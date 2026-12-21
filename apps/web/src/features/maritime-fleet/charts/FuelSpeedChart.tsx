import { useMemo } from 'react'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { cssVar } from '@/components/wrappers/useChartTheme'
import type { ChartMode } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'
import type { TFuelSpeedPoint } from '@/types/maritime-fleet'

interface FuelSpeedChartProps {
  data: TFuelSpeedPoint[]
}

export function FuelSpeedChart({ data }: FuelSpeedChartProps) {
  const { dark } = useDarkMode()
  const mode: ChartMode = dark ? 'dark' : 'light'

  const option = useMemo(
    () => ({
      backgroundColor: 'transparent',
      color: [cssVar('--color-chart-1')],
      grid: { top: 16, right: 8, bottom: 24, left: 48, containLabel: false },
      xAxis: {
        type: 'value',
        name: 'Speed (kn)',
        nameTextStyle: { fontSize: 10, color: cssVar('--color-font-secondary') },
        min: 7,
        max: 17,
        axisLabel: { fontSize: 10, color: cssVar('--color-font-secondary') },
        splitLine: { lineStyle: { color: cssVar('--color-border-primary'), type: 'dashed' } },
      },
      yAxis: {
        type: 'value',
        name: 't/day',
        nameTextStyle: { fontSize: 10, color: cssVar('--color-font-secondary') },
        axisLabel: { fontSize: 10, color: cssVar('--color-font-secondary') },
        splitLine: { lineStyle: { color: cssVar('--color-border-primary'), type: 'dashed' } },
      },
      series: [
        {
          type: 'line',
          data: data.map((d) => [d.speed, d.fuel]),
          smooth: true,
          symbol: 'circle',
          symbolSize: 5,
          lineStyle: { width: 2, color: cssVar('--color-chart-1') },
          itemStyle: { color: cssVar('--color-chart-1') },
          markLine: {
            silent: true,
            lineStyle: { type: 'dashed', width: 1, color: cssVar('--color-font-secondary') },
            data: [{ xAxis: 12.5, name: 'Eco-Speed 12.5 kn' }],
            label: {
              fontSize: 10,
              formatter: 'Eco 12.5kn',
              color: cssVar('--color-font-primary'),
            },
          },
        },
      ],
      tooltip: {
        trigger: 'axis',
        formatter: (params: unknown) => {
          const p = (params as { data: [number, number] }[])[0]
          return `Speed: ${p.data[0]} kn<br/>Fuel: ${p.data[1]} t/day`
        },
      },
    }),
    [data, dark],
  )

  return <EChartWrapper option={option} mode={mode} height={210} width="100%" />
}
