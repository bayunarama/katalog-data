import type { TProjectInfo, TMilestone } from '@/types/construction-analytics'
import { EChartWrapper } from '@/components/wrappers/EChartWrapper'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { cssVar } from '@/components/wrappers/useChartTheme'

interface Props {
  project: TProjectInfo
  milestones: TMilestone[]
  progressTrend: number[]
}

export function OverallProgressCard({ project, milestones, progressTrend }: Props) {
  const dark = useDarkMode()

  const sparklineOption = {
    grid: { top: 2, bottom: 2, left: 2, right: 2 },
    xAxis: { type: 'category' as const, show: false },
    yAxis: { type: 'value' as const, show: false, min: 0, max: 100 },
    series: [{
      type: 'line' as const,
      data: progressTrend,
      smooth: true,
      symbol: 'none',
      lineStyle: { color: cssVar('--color-primary'), width: 2 },
      areaStyle: { color: { type: 'linear' as const, x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: cssVar('--color-primary') + '44' }, { offset: 1, color: 'transparent' }] } },
    }],
  }

  const milestoneStatusCls = (status: TMilestone['status']) => {
    if (status === 'done') return 'bg-success border-success'
    if (status === 'active') return 'bg-primary border-primary'
    return 'bg-transparent border-border-primary'
  }

  const deviationPct = project.overallProgress - project.target

  return (
    <div className="bg-card text-card-foreground border border-border-primary p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-primary text-lg">⬡</span>
          <span className="text-sm font-semibold text-foreground">Overall Project Progress</span>
        </div>
        <span className="text-xs px-2 py-0.5 bg-info-light text-info-bold rounded">Live</span>
      </div>

      <div>
        <p className="text-xs text-muted-foreground">{project.name}</p>
        <p className="text-xs text-muted-foreground">{project.unit}</p>
      </div>

      <div className="flex items-end gap-3">
        <span className="text-4xl font-bold text-foreground">{project.overallProgress}%</span>
        <div className="flex flex-col gap-0.5 pb-1">
          <span className="text-xs text-muted-foreground">Target: {project.target}%</span>
          <span className={`text-xs font-semibold ${deviationPct >= 0 ? 'text-success' : 'text-error'}`}>
            {deviationPct >= 0 ? '+' : ''}{deviationPct}% vs target
          </span>
        </div>
      </div>

      <div className="relative">
        <div className="h-1.5 bg-border-primary overflow-hidden rounded-full">
          <div
            className="h-full rounded-full transition-all bg-primary"
            style={{ width: `${project.overallProgress}%` }}
          />
        </div>
        <div
          className="absolute top-0 h-1.5 w-0.5 bg-warning"
          style={{ left: `${project.target}%` }}
        />
      </div>

      <div className="flex items-center gap-1 overflow-x-auto">
        {milestones.map((m, i) => (
          <div key={m.id} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-3 h-3 rounded-full border-2 ${milestoneStatusCls(m.status)}`} />
              <span className="text-[10px] text-muted-foreground whitespace-nowrap">{m.label}</span>
              <span className="text-[10px] font-semibold text-foreground">{m.pct}%</span>
            </div>
            {i < milestones.length - 1 && (
              <div className={`h-px w-4 mx-1 mb-5 ${m.status === 'done' ? 'bg-success' : 'bg-border-primary'}`} />
            )}
          </div>
        ))}
      </div>

      <div>
        <p className="text-xs text-muted-foreground mb-1">Progress Trend (8 minggu)</p>
        <EChartWrapper option={sparklineOption} mode={dark ? 'dark' : 'light'} height={60} />
      </div>
    </div>
  )
}
