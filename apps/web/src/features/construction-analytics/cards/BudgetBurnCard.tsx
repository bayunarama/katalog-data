import type { TBudget } from '@/types/construction-analytics'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { cssVar } from '@/components/wrappers/useChartTheme'

interface Props {
  budget: TBudget
}

export function BudgetBurnCard({ budget }: Props) {
  const dark = useDarkMode()

  const donutOption = {
    tooltip: { trigger: 'item' as const, formatter: '{b}: Rp {c}Jt' },
    legend: { show: false },
    series: [{
      type: 'pie' as const,
      radius: ['55%', '80%'],
      center: ['50%', '50%'],
      data: budget.breakdown.map((b) => ({ name: b.name, value: b.value })),
      label: { show: false },
      itemStyle: { borderRadius: 2 },
    }],
  }

  return (
    <div className="bg-card text-card-foreground border border-border-primary p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-warning text-lg">⬡</span>
          <span className="text-sm font-semibold text-foreground">Budget Burn Rate</span>
        </div>
        <span className="text-xs px-2 py-0.5 bg-error-light text-error-bold rounded">Overspend</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Aktual Terpakai</span>
          <span className="text-xl font-bold text-foreground">Rp {(budget.actual / 1000).toFixed(2)}M</span>
          <span className="text-xs text-muted-foreground">dari RAB Rp {(budget.rab / 1000).toFixed(2)}M</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Deviasi</span>
          <span className="text-xl font-bold text-error">+Rp {budget.deviation}Jt</span>
          <span className="text-xs text-error">Overspend</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Aktual</span>
            <span className="font-semibold text-foreground">{budget.actualPct}%</span>
          </div>
          <div className="h-1.5 bg-border-primary overflow-hidden rounded-full">
            <div className="h-full rounded-full transition-all bg-error" style={{ width: `${budget.actualPct}%` }} />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Rencana</span>
            <span className="font-semibold text-foreground">{budget.plannedPct}%</span>
          </div>
          <div className="h-1.5 bg-border-primary overflow-hidden rounded-full">
            <div className="h-full rounded-full transition-all bg-primary" style={{ width: `${budget.plannedPct}%` }} />
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs text-muted-foreground mb-1">Komposisi Budget</p>
        <EChartWrapper option={donutOption} mode={dark ? 'dark' : 'light'} height={140} />
      </div>
    </div>
  )
}
