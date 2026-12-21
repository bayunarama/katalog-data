import { useRef, useMemo, useState, useEffect } from 'react'
import * as echarts from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TSunburstNode } from '@/types/media-analytics'
import type { EChartsOption } from 'echarts'

interface Props {
  data: TSunburstNode
}

function getRetentionColor(score?: number): string {
  if (score === undefined) return '#60C8F0'
  if (score >= 75) return '#2EA38C'
  if (score >= 50) return '#FFB81F'
  return '#FF4444'
}

function mapNode(node: TSunburstNode): object {
  return {
    name: node.name,
    value: node.value,
    itemStyle: { color: getRetentionColor(node.retentionScore) },
    children: node.children?.map(mapNode),
  }
}

export function TrafficSunburstChart({ data }: Props) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const [fontPrimary, setFontPrimary] = useState(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--text-color-primary').trim() || '#111'
  )

  useEffect(() => {
    setFontPrimary(
      getComputedStyle(document.documentElement).getPropertyValue('--text-color-primary').trim() || '#111'
    )
  }, [dark])

  const option = useMemo<EChartsOption>(() => ({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      formatter: (params: unknown) => {
        const p = params as { name: string; value?: number; data: { itemStyle?: { color?: string } } }
        const score = (params as { treePathInfo?: { dataIndex: number }[] })
        void score
        return `<b>${p.name}</b>${p.value != null ? `<br/>Views: ${p.value.toLocaleString()}` : ''}`
      },
    },
    series: [
      {
        type: 'sunburst',
        data: data.children?.map(mapNode) ?? [],
        radius: ['15%', '90%'],
        label: {
          show: true,
          fontSize: 11,
          color: fontPrimary,
          overflow: 'truncate',
        },
        emphasis: {
          focus: 'ancestor',
        },
        levels: [
          {},
          { r0: '15%', r: '40%', label: { rotate: 'tangential' } },
          { r0: '40%', r: '65%', label: { rotate: 'tangential' } },
          { r0: '65%', r: '90%', label: { position: 'outside', padding: 3 } },
        ],
      },
    ],
  }), [data, dark, fontPrimary])

  const legend = (
    <div className="flex items-center gap-4 text-label-sm font-medium text-font-secondary">
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#2EA38C] inline-block" /> ≥75 Retention
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#FFB81F] inline-block" /> 50–74
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 bg-[#FF4444] inline-block" /> &lt;50
      </span>
    </div>
  )

  return (
    <ChartCardShell
      title="Audience Traffic Source Flow"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="traffic-sunburst"
      legend={legend}
      maximizeContent={<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={dark ? 'dark' : 'light'}
        height={360}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
