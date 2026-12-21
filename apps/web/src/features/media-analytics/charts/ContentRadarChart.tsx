import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TRadarContent } from '@/types/media-analytics'
import type { EChartsOption } from 'echarts'

interface Props {
  data: TRadarContent
}

export function ContentRadarChart({ data }: Props) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => ({
    backgroundColor: 'transparent',
    legend: {
      data: ['Video Terbaru', 'Rata-rata Konten Sukses'],
      textStyle: { color: cssVar('--color-font-secondary'), fontSize: 11 },
      bottom: 0,
    },
    radar: {
      indicator: data.criteria.map((name) => ({ name, max: 100 })),
      axisName: { color: cssVar('--color-font-secondary'), fontSize: 11 },
      splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      splitArea: { show: false },
      axisLine: { lineStyle: { color: cssVar('--color-border-primary') } },
    },
    series: [
      {
        type: 'radar',
        data: [
          {
            name: 'Video Terbaru',
            value: data.latestValues,
            lineStyle: { color: '#8E44AD', width: 2 },
            areaStyle: { color: 'rgba(142,68,173,0.25)' },
            itemStyle: { color: '#8E44AD' },
          },
          {
            name: 'Rata-rata Konten Sukses',
            value: data.avgValues,
            lineStyle: { color: 'rgba(91,93,99,0.8)', width: 1.5 },
            areaStyle: { color: 'rgba(91,93,99,0.15)' },
            itemStyle: { color: 'rgba(91,93,99,0.6)' },
          },
        ],
      },
    ],
    tooltip: {
      trigger: 'item',
    },
  }), [data, dark])

  return (
    <ChartCardShell
      title="Content Attribute &amp; Sentiment Balance"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="content-radar"
      maximizeContent={<EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={dark ? 'dark' : 'light'}
        height={300}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
