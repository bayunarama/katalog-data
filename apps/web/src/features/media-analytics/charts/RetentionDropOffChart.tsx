import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TRetentionDropOff } from '@/types/media-analytics'
import type { EChartsOption } from 'echarts'

interface Props {
  data: TRetentionDropOff
}

const heatmapColorMap: Record<number, string> = {
  0: '#FF4444',
  1: '#60C8F0',
  2: '#2EA38C',
}

export function RetentionDropOffChart({ data }: Props) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => {
    const heatmapBarData = data.heatmapValues.map((v) => ({
      value: 100,
      itemStyle: { color: heatmapColorMap[v] ?? '#60C8F0', opacity: 0.15 },
    }))

    return {
      backgroundColor: 'transparent',
      grid: { top: 24, bottom: 40, left: 48, right: 16 },
      xAxis: {
        type: 'category',
        data: data.timeLabels,
        axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11 },
        axisLine: { lineStyle: { color: cssVar('--color-border-primary') } },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: { color: cssVar('--color-font-secondary'), fontSize: 11, formatter: '{value}%' },
        splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      },
      tooltip: {
        trigger: 'axis',
        formatter: (params: unknown) => {
          const p = params as { name: string; value: number }[]
          if (!p || !p[0]) return ''
          return `${p[0].name}: <b>${p[0].value}%</b>`
        },
      },
      series: [
        {
          name: 'Heatmap',
          type: 'bar',
          data: heatmapBarData,
          barWidth: '100%',
          barGap: '-100%',
          z: 1,
        },
        {
          name: 'Retention',
          type: 'line',
          data: data.retentionValues,
          smooth: true,
          symbol: 'none',
          z: 2,
          lineStyle: { color: '#60C8F0', width: 2 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(96,200,240,0.3)' },
                { offset: 1, color: 'rgba(96,200,240,0)' },
              ],
            },
          },
        },
      ],
    }
  }, [data, dark])

  const legend = (
    <div className="flex items-center gap-4 text-label-sm font-medium">
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-0.5 bg-[#FF4444] inline-block" /> Skip / Drop-off
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-0.5 bg-[#60C8F0] inline-block" /> Normal
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-3 h-0.5 bg-[#2EA38C] inline-block" /> Rewatch
      </span>
    </div>
  )

  return (
    <ChartCardShell
      title="Retention Drop-Off &amp; Heatmap"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="retention-dropoff"
      legend={legend}
      maximizeContent={<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={dark ? 'dark' : 'light'}
        height={280}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
