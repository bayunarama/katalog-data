import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TBubbleVideo } from '@/types/media-analytics'
import type { EChartsOption } from 'echarts'

interface Props {
  data: TBubbleVideo[]
}

const categoryColors: Record<string, string> = {
  'house-tour': '#FF6433',
  'product-review': '#8E44AD',
  'tech-tutorial': '#2EA38C',
}

const categoryLabels: Record<string, string> = {
  'house-tour': 'House Tour',
  'product-review': 'Product Review',
  'tech-tutorial': 'Tech Tutorial',
}

export function ContentMatrixChart({ data }: Props) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => {
    const categories = ['house-tour', 'product-review', 'tech-tutorial']

    const series = categories.map((cat) => ({
      name: categoryLabels[cat],
      type: 'scatter' as const,
      data: data
        .filter((v) => v.category === cat)
        .map((v) => ({
          value: [v.productionCost, v.totalViews, v.revenue, v.title] as [number, number, number, string],
          symbolSize: Math.sqrt(v.revenue) * 0.8,
        })),
      itemStyle: { color: categoryColors[cat], opacity: 0.85 },
      emphasis: { itemStyle: { opacity: 1 } },
    }))

    return {
      backgroundColor: 'transparent',
      legend: {
        data: categories.map((c) => categoryLabels[c]),
        textStyle: { color: cssVar('--color-font-secondary') },
        bottom: 0,
      },
      grid: { top: 16, bottom: 48, left: 64, right: 16 },
      xAxis: {
        type: 'value',
        name: 'Production Cost (USD)',
        nameTextStyle: { color: cssVar('--color-font-secondary'), fontSize: 11 },
        axisLabel: {
          color: cssVar('--color-font-secondary'),
          fontSize: 11,
          formatter: (v: number) => `$${(v / 1000).toFixed(1)}K`,
        },
        splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      },
      yAxis: {
        type: 'value',
        name: 'Total Views',
        nameTextStyle: { color: cssVar('--color-font-secondary'), fontSize: 11 },
        axisLabel: {
          color: cssVar('--color-font-secondary'),
          fontSize: 11,
          formatter: (v: number) => v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : `${(v / 1000).toFixed(0)}K`,
        },
        splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      },
      tooltip: {
        trigger: 'item',
        formatter: (params: unknown) => {
          const p = params as { data: { value: [number, number, number, string] } }
          const [cost, views, revenue, title] = p.data.value
          return [
            `<b>${title}</b>`,
            `Cost: $${cost.toLocaleString()}`,
            `Views: ${views.toLocaleString()}`,
            `Revenue: $${revenue.toLocaleString()}`,
          ].join('<br/>')
        },
      },
      series,
    }
  }, [data, dark])

  return (
    <ChartCardShell
      title="Content Matrix &amp; Asset ROI"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="content-matrix"
      maximizeContent={<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={dark ? 'dark' : 'light'}
        height={320}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
