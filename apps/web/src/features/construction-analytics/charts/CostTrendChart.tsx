import type { TCostTrend } from '@/types/construction-analytics'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { cssVar } from '@/components/wrappers/useChartTheme'

interface Props {
  costTrend: TCostTrend
}

export function CostTrendChart({ costTrend }: Props) {
  const dark = useDarkMode()

  const option = {
    tooltip: {
      trigger: 'axis' as const,
      formatter: (params: { seriesName: string; value: number }[]) =>
        params.map((p) => `${p.seriesName}: Rp ${p.value}Jt`).join('<br/>'),
    },
    legend: {
      data: ['Aktual', 'Rencana RAB'],
      top: 0,
      right: 0,
      textStyle: { fontSize: 11 },
    },
    grid: { top: 32, bottom: 24, left: 60, right: 16 },
    xAxis: {
      type: 'category' as const,
      data: costTrend.months,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { fontSize: 11 },
    },
    yAxis: {
      type: 'value' as const,
      axisLabel: { fontSize: 10, formatter: (v: number) => `Rp ${v}Jt` },
      splitLine: { lineStyle: { type: 'dashed' as const } },
    },
    series: [
      {
        name: 'Aktual',
        type: 'line' as const,
        data: costTrend.actual,
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        lineStyle: { color: cssVar('--color-primary'), width: 2 },
        itemStyle: { color: cssVar('--color-primary') },
      },
      {
        name: 'Rencana RAB',
        type: 'line' as const,
        data: costTrend.planned,
        smooth: true,
        symbol: 'circle',
        symbolSize: 5,
        lineStyle: { color: cssVar('--color-warning'), width: 2, type: 'dashed' as const },
        itemStyle: { color: cssVar('--color-warning') },
      },
    ],
  }

  return (
    <div className="bg-card text-card-foreground border border-border-primary p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-primary text-lg">⬡</span>
          <span className="text-sm font-semibold text-foreground">Budget Burn — Aktual vs Rencana</span>
        </div>
        <span className="text-xs text-muted-foreground">Jan – Agt 2026</span>
      </div>
      <EChartWrapper option={option} mode={dark ? 'dark' : 'light'} height={220} />
    </div>
  )
}
