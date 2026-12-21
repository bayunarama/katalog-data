import type { TWorkforce } from '@/types/construction-analytics'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { cssVar } from '@/components/wrappers/useChartTheme'

interface Props {
  workforce: TWorkforce
}

export function WorkforceEfficiencyCard({ workforce }: Props) {
  const dark = useDarkMode()

  const gaugeOption = {
    series: [{
      type: 'gauge' as const,
      startAngle: 200,
      endAngle: -20,
      min: 0,
      max: 100,
      radius: '100%',
      pointer: { show: false },
      progress: { show: true, width: 8, itemStyle: { color: cssVar('--color-primary') } },
      axisLine: { lineStyle: { width: 8, color: [[1, cssVar('--color-border-primary')]] } },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: { show: false },
      detail: {
        valueAnimation: true,
        fontSize: 14,
        fontWeight: 700,
        color: cssVar('--color-foreground'),
        formatter: '{value}%',
        offsetCenter: [0, 0],
      },
      data: [{ value: workforce.efficiency }],
    }],
  }

  const barOption = {
    grid: { top: 4, bottom: 4, left: 30, right: 4 },
    xAxis: { type: 'value' as const, show: false },
    yAxis: {
      type: 'category' as const,
      data: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { fontSize: 9, color: cssVar('--color-muted-foreground') },
    },
    series: [
      {
        name: 'Aktual',
        type: 'bar' as const,
        data: workforce.weeklyActual,
        barMaxWidth: 6,
        itemStyle: { color: cssVar('--color-primary'), borderRadius: 2 },
      },
      {
        name: 'Plan',
        type: 'bar' as const,
        data: workforce.weeklyPlan,
        barMaxWidth: 6,
        itemStyle: { color: cssVar('--color-border-primary'), borderRadius: 2 },
      },
    ],
  }

  return (
    <div className="bg-card text-card-foreground border border-border-primary p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-success text-lg">⬡</span>
          <span className="text-sm font-semibold text-foreground">Workforce Efficiency</span>
        </div>
        <span className="text-xs px-2 py-0.5 bg-success-light text-success-bold rounded">On Track</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Pekerja Aktif</span>
          <span className="text-xl font-bold text-foreground">{workforce.active}<span className="text-sm text-muted-foreground">/{workforce.planned}</span></span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted-foreground">Man-hours</span>
          <span className="text-xl font-bold text-foreground">{workforce.manhours}<span className="text-sm text-muted-foreground">/{workforce.manhourTarget}</span></span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">
          <EChartWrapper option={gaugeOption} mode={dark ? 'dark' : 'light'} height={80} width={80} />
        </div>
        <div className="flex-1">
          <p className="text-xs text-muted-foreground mb-1">Man-hours per hari</p>
          <EChartWrapper option={barOption} mode={dark ? 'dark' : 'light'} height={90} />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="text-xs text-muted-foreground">Komposisi Peran</p>
        {workforce.roles.map((role) => (
          <div key={role.name} className="flex items-center gap-2">
            <span className="text-[10px] text-muted-foreground w-24 shrink-0">{role.name}</span>
            <div className="flex-1 h-1.5 bg-border-primary overflow-hidden rounded-full">
              <div className="h-full rounded-full transition-all bg-primary" style={{ width: `${role.pct}%` }} />
            </div>
            <span className="text-[10px] font-semibold text-foreground w-4 text-right">{role.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
