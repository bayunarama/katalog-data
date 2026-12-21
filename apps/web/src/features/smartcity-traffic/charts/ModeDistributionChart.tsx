import { useRef, useMemo } from 'react'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { cssVar, type ChartMode } from '@/components/wrappers/useChartTheme'
import { useDarkMode } from '@/hooks/use-dark-mode'

const MODES = [
  { name: 'Private Car', value: 42, colorVar: '--chart-1' },
  { name: 'Bus', value: 28, colorVar: '--chart-2' },
  { name: 'Rail', value: 18, colorVar: '--chart-3' },
  { name: 'Motorcycle', value: 12, colorVar: '--chart-4' },
]

export function ModeDistributionChart() {
  const chartRef = useRef<echarts.ECharts | null>(null)
  const dark = useDarkMode()
  const mode: ChartMode = dark ? 'dark' : 'light'

  const option = useMemo(() => {
    const colors = MODES.map((m) => cssVar(m.colorVar))

    return {
      backgroundColor: 'transparent',
      color: colors,
      legend: { show: false },
      series: [
        {
          type: 'pie' as const,
          radius: ['45%', '75%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: false,
          label: { show: false },
          labelLine: { show: false },
          data: MODES.map((m) => ({ value: m.value, name: m.name })),
        },
      ],
    }
  }, [dark])

  return (
    <div>
      <p className="text-body-md font-semibold text-font-primary mb-3">Mode Distribution</p>
      <div className="flex justify-center">
        <EChartWrapper
          option={option}
          mode={mode}
          height={120}
          onChartReady={(c) => { chartRef.current = c }}
        />
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-2">
        {MODES.map((m) => (
          <div key={m.name} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 shrink-0"
              style={{ background: `var(${m.colorVar})` }}
            />
            <span className="text-label-sm text-font-secondary">{m.name}</span>
            <span className="text-label-sm text-font-primary font-semibold ml-auto">{m.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
