import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { cssVar, type ChartMode } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'

export function PredictiveCongestionChart() {
  const chartRef = useRef<echarts.ECharts | null>(null)
  const dark = useDarkMode()
  const mode: ChartMode = dark ? 'dark' : 'light'

  const option = useMemo(() => {
    const c1 = cssVar('--chart-1')
    const warn = cssVar('--warning-base')
    const border = cssVar('--border-primary')
    const fontSec = cssVar('--text-color-secondary')

    function withAlpha(rgb: string, a: number) {
      return rgb.replace('rgb(', 'rgba(').replace(')', `,${a})`)
    }

    return {
      backgroundColor: 'transparent',
      grid: { left: 48, right: 16, top: 24, bottom: 32, containLabel: false },
      xAxis: {
        type: 'category' as const,
        data: ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
        axisLine: { lineStyle: { color: border } },
        axisTick: { show: false },
        axisLabel: { color: fontSec, fontSize: 10 },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value' as const,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: fontSec, fontSize: 10 },
        splitLine: { lineStyle: { color: border, type: 'dashed' as const } },
      },
      legend: { top: 0, right: 0, textStyle: { color: fontSec, fontSize: 10 } },
      series: [
        {
          name: 'Actual',
          type: 'line' as const,
          data: [40, 65, 80, 72, 68, 60, 55, null, null, null],
          smooth: true,
          lineStyle: { width: 2, color: c1 },
          symbol: 'circle',
          symbolSize: 4,
          itemStyle: { color: c1 },
          areaStyle: {
            color: {
              type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: withAlpha(c1, 0.25) },
                { offset: 1, color: withAlpha(c1, 0) },
              ],
            },
          },
        },
        {
          name: 'Forecast',
          type: 'line' as const,
          data: [null, null, null, null, null, 60, 58, 70, 85, 78],
          smooth: true,
          lineStyle: { width: 2, color: warn, type: 'dashed' as const },
          symbol: 'circle',
          symbolSize: 4,
          itemStyle: { color: warn },
          areaStyle: {
            color: {
              type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1,
              colorStops: [
                { offset: 0, color: withAlpha(warn, 0.15) },
                { offset: 1, color: withAlpha(warn, 0) },
              ],
            },
          },
        },
      ],
    }
  }, [dark])

  return (
    <ChartCardShell
      title="Predictive Congestion"
      chartInstanceRef={chartRef}
      maximizeContent={
        <EChartWrapper option={option} mode={mode} height="100%" onChartReady={(c) => { chartRef.current = c }} />
      }
    >
      <EChartWrapper
        option={option}
        mode={mode}
        height={160}
        onChartReady={(c) => { chartRef.current = c }}
      />
    </ChartCardShell>
  )
}
