import { useRef, useMemo } from 'react'
import * as echarts from 'echarts'
import { ChartCardShell } from '@/components/wrappers/ChartCardShell'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { cssVar, type ChartMode } from '@/components/wrappers/useChartTheme'

import { useDarkMode } from '@/hooks/use-dark-mode'

export function VehicleVolumeTrendChart() {
  const chartRef = useRef<echarts.ECharts | null>(null)
  const dark = useDarkMode()
  const mode: ChartMode = dark ? 'dark' : 'light'

  const option = useMemo(() => {
    const c1 = cssVar('--chart-1')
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
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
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
          name: 'This Week',
          type: 'bar' as const,
          data: [120, 180, 160, 200, 175, 95, 80],
          barWidth: '35%',
          itemStyle: { color: c1 },
        },
        {
          name: 'Last Week',
          type: 'bar' as const,
          data: [100, 160, 140, 180, 155, 85, 70],
          barWidth: '35%',
          itemStyle: { color: withAlpha(c1, 0.4) },
        },
      ],
    }
  }, [dark])

  return (
    <ChartCardShell
      title="Vehicle Volume Trend"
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
