import { useMemo, useRef } from 'react'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { ChartMode } from '@/components/wrappers/useChartTheme'
import type { TResourceAllocation } from '@/types/infra-health'

const SERIES_COLORS = ['#60C8F0', '#2EA38C', '#FFB81F', '#FF6433']

interface ResourceAllocationChartProps {
  data: TResourceAllocation
}

export function ResourceAllocationChart({ data }: ResourceAllocationChartProps) {
  const dark = useDarkMode()
  const mode: ChartMode = dark ? 'dark' : 'light'
  const chartRef = useRef<echarts.ECharts | null>(null)

  const option = useMemo<EChartsOption>(() => {
    const borderColor = cssVar('--color-border-primary')
    const labelColor = cssVar('--color-font-secondary')
    return {
    backgroundColor: 'transparent',
    grid: { left: 16, right: 16, top: 8, bottom: 0, containLabel: true },
    xAxis: {
      type: 'category',
      data: data.nodes,
      axisLine: { lineStyle: { color: borderColor } },
      axisTick: { show: false },
      axisLabel: { color: labelColor, fontSize: 12, fontFamily: 'Montserrat' },
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: borderColor, type: 'dashed' } },
      axisLabel: { color: labelColor, fontSize: 12, formatter: '{value}%', fontFamily: 'Montserrat' },
    },
    series: data.series.map((s, i) => ({
      name: s.name,
      type: 'bar',
      stack: i % 2 === 0 ? 'cpu' : 'ram',
      data: s.data,
      itemStyle: { color: SERIES_COLORS[i] ?? '#60C8F0' },
      barMaxWidth: 48,
      label: {
        show: false,
      },
    })),
    legend: {
      bottom: 0,
      textStyle: { color: labelColor, fontSize: 12, fontFamily: 'Montserrat' },
      itemWidth: 12,
      itemHeight: 8,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: unknown) => {
        const items = params as Array<{ seriesName: string; value: number; color: string }>
        const lines = items
          .map((p) => `<span style="display:inline-block;width:8px;height:8px;background:${p.color};margin-right:6px;"></span>${p.seriesName}: <b>${p.value}%</b>`)
          .join('<br/>')
        return `<div style="font-family:Montserrat,sans-serif;font-size:12px">${lines}</div>`
      },
    },
    }
  }, [data, dark])

  return (
    <ChartCardShell
      title="Resource Allocation by Node"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="resource-allocation"
      maximizeContent={<EChartWrapper option={option} mode={mode} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={mode}
        height={280}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
