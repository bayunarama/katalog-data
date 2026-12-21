import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TCTRImpression } from '@/types/media-analytics'
import type { EChartsOption } from 'echarts'

interface Props {
  data: TCTRImpression
}

function formatImpressionAxis(v: number): string {
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`
  if (v >= 1_000) return `${(v / 1_000).toFixed(0)}K`
  return String(v)
}

export function CTRImpressionChart({ data }: Props) {
  const dark = useDarkMode()
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => ({
    backgroundColor: 'transparent',
    grid: { top: 24, bottom: 40, left: 56, right: 64 },
    legend: {
      data: ['CTR (%)', 'Impressions'],
      textStyle: { color: cssVar('--color-font-secondary') },
      bottom: 0,
    },
    xAxis: {
      type: 'category',
      data: data.hours.map((h) => `${h}h`),
      axisLabel: {
        color: cssVar('--color-font-secondary'),
        fontSize: 10,
        interval: 5,
      },
      axisLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      splitLine: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        name: 'CTR %',
        min: 0,
        max: 16,
        nameTextStyle: { color: '#60C8F0', fontSize: 11 },
        axisLabel: { color: '#60C8F0', fontSize: 11, formatter: '{value}%' },
        splitLine: { lineStyle: { color: cssVar('--color-border-primary') } },
      },
      {
        type: 'value',
        name: 'Impressions',
        nameTextStyle: { color: '#FFB81F', fontSize: 11 },
        axisLabel: {
          color: '#FFB81F',
          fontSize: 11,
          formatter: (v: number) => formatImpressionAxis(v),
        },
        splitLine: { show: false },
      },
    ],
    tooltip: {
      trigger: 'axis',
    },
    series: [
      {
        name: 'CTR (%)',
        type: 'line',
        yAxisIndex: 0,
        data: data.ctrValues,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#60C8F0', width: 2 },
        markLine: {
          silent: true,
          lineStyle: { color: '#60C8F0', type: 'dashed', opacity: 0.6 },
          data: [
            {
              yAxis: 4,
              label: { show: true, formatter: 'Ganti Thumbnail', color: '#60C8F0', position: 'end' },
            },
          ],
        },
      },
      {
        name: 'Impressions',
        type: 'line',
        yAxisIndex: 1,
        data: data.impressionValues,
        smooth: true,
        symbol: 'none',
        lineStyle: { color: '#FFB81F', width: 2 },
      },
    ],
  }), [data, dark])

  return (
    <ChartCardShell
      title="CTR vs Impression Velocity (48h)"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="ctr-impression"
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
