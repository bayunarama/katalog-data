import { useMemo, useRef } from 'react'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { cssVar } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { ChartMode } from '@/components/wrappers/useChartTheme'
import type { TSystemLoad } from '@/types/infra-health'

interface SystemLoadHeatmapProps {
  data: TSystemLoad
}

export function SystemLoadHeatmap({ data }: SystemLoadHeatmapProps) {
  const dark = useDarkMode()
  const mode: ChartMode = dark ? 'dark' : 'light'
  const chartRef = useRef<echarts.ECharts | null>(null)

  const flatData = useMemo(() => {
    const result: [number, number, number][] = []
    data.days.forEach((_, dayIdx) => {
      data.hours.forEach((_, hourIdx) => {
        result.push([hourIdx, dayIdx, data.values[dayIdx][hourIdx]])
      })
    })
    return result
  }, [data])

  const option = useMemo<EChartsOption>(() => {
    const borderColor = cssVar('--color-border-primary')
    const labelColor = cssVar('--color-font-secondary')
    const bgColor = cssVar('--color-background-primary')
    const bgLow = dark ? '#0d2a38' : '#e8f7fd'   // chart-series-1 low-intensity tint
    const bgMid = dark ? '#1e6a8a' : '#2EA38C'   // chart-series-2
    const bgHigh = '#60C8F0'                      // chart-series-1
    return {
    backgroundColor: 'transparent',
    grid: { left: 56, right: 16, top: 8, bottom: 40 },
    xAxis: {
      type: 'category',
      data: data.hours.map((h) => `${h}:00`),
      axisLine: { lineStyle: { color: borderColor } },
      axisTick: { show: false },
      axisLabel: { color: labelColor, fontSize: 11, fontFamily: 'Montserrat' },
      splitArea: { show: false },
    },
    yAxis: {
      type: 'category',
      data: data.days,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: labelColor, fontSize: 12, fontFamily: 'Montserrat' },
      splitArea: { show: false },
    },
    visualMap: {
      min: 0,
      max: 100,
      calculable: false,
      orient: 'horizontal',
      left: 'center',
      bottom: 0,
      textStyle: { color: labelColor, fontSize: 11, fontFamily: 'Montserrat' },
      inRange: { color: [bgLow, bgMid, bgHigh] },
      itemWidth: 12,
      itemHeight: 80,
    },
    series: [
      {
        name: 'System Load',
        type: 'heatmap',
        data: flatData,
        label: { show: false },
        itemStyle: { borderColor: cssVar('--color-background-secondary') || borderColor, borderWidth: 2 },
        emphasis: {
          itemStyle: { shadowBlur: 6, shadowColor: 'rgba(96,200,240,0.4)' },
        },
      },
    ],
    tooltip: {
      trigger: 'item',
      formatter: (params: unknown) => {
        const p = params as { data: [number, number, number] }
        const hour = data.hours[p.data[0]]
        const day = data.days[p.data[1]]
        const load = p.data[2]
        return `<div style="font-family:Montserrat,sans-serif;font-size:12px">${day} ${hour}:00<br/><b>Load: ${load}%</b></div>`
      },
    },
    }
  }, [data, flatData, dark])

  return (
    <ChartCardShell
      title="System Load Heatmap"
      chartInstanceRef={chartRef}
      downloadData={data}
      downloadFilename="system-load-heatmap"
      maximizeContent={<EChartWrapper option={option} mode={mode} height="100%" />}
    >
      <EChartWrapper
        option={option}
        mode={mode}
        height={240}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
