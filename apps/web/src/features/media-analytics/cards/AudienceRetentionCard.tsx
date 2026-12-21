import { useRef, useEffect } from 'react'
import * as echarts from 'echarts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { TAudienceRetention } from '@/types/media-analytics'

interface Props {
  data: TAudienceRetention
}

function getRetentionState(pct: number): 'high' | 'moderate' | 'critical' {
  if (pct >= 50) return 'high'
  if (pct >= 30) return 'moderate'
  return 'critical'
}

export function AudienceRetentionCard({ data }: Props) {
  const chartRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<echarts.ECharts | null>(null)
  const state = getRetentionState(data.retentionPercent)

  const valueColor =
    state === 'high'
      ? 'text-success'
      : state === 'moderate'
        ? 'text-tertiary'
        : 'text-error'

  const lineColor =
    state === 'high' ? '#2EA38C' : state === 'moderate' ? '#FFB81F' : '#FF4444'

  const badgeLabel = state === 'high' ? 'HIGH' : state === 'moderate' ? 'MODERATE' : 'CRITICAL'
  const badgeVariant = state === 'high' ? 'success' : state === 'moderate' ? 'warning' : 'destructive'

  useEffect(() => {
    if (!chartRef.current) return
    instanceRef.current = echarts.init(chartRef.current, undefined, { renderer: 'svg' })
    instanceRef.current.setOption({
      backgroundColor: 'transparent',
      grid: { top: 2, bottom: 2, left: 2, right: 2 },
      xAxis: { type: 'category', show: false, data: data.recentVideoTrend.map((_, i) => i) },
      yAxis: { type: 'value', show: false },
      series: [
        {
          type: 'line',
          data: data.recentVideoTrend,
          smooth: true,
          symbol: 'none',
          lineStyle: { color: lineColor, width: 2 },
          areaStyle: { color: 'transparent' },
        },
      ],
    })
    return () => {
      instanceRef.current?.dispose()
    }
  }, [data.recentVideoTrend, lineColor])

  return (
    <Card className="bg-card border-border-primary rounded-none h-full flex flex-col">
      <CardHeader className="p-5 flex-row items-start justify-between gap-2 space-y-0 border-none pb-0">
        <CardTitle className="text-h6 font-semibold text-font-secondary">Audience Retention</CardTitle>
        <Badge variant={badgeVariant}>{badgeLabel}</Badge>
      </CardHeader>
      <CardContent className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex items-end justify-between">
          <span className={`text-h2 font-bold ${valueColor}`}>
            {data.retentionPercent}%
          </span>
          <div ref={chartRef} style={{ width: 60, height: 40 }} />
        </div>
        <p className="text-body-sm font-regular text-font-secondary">
          +{data.industryBenchmarkDiff}% di atas rata-rata{' '}
          <span className="text-font-primary font-medium">{data.categoryLabel}</span>
        </p>
      </CardContent>
    </Card>
  )
}
