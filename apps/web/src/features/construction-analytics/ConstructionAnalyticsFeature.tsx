import { useEffect } from 'react'
import { useConstructionAnalyticsStore } from '@/stores/useConstructionAnalyticsStore'
import { OverallProgressCard } from './cards/OverallProgressCard'
import { BudgetBurnCard } from './cards/BudgetBurnCard'
import { MaterialInventoryCard } from './cards/MaterialInventoryCard'
import { WorkforceEfficiencyCard } from './cards/WorkforceEfficiencyCard'
import { WeatherImpactCard } from './cards/WeatherImpactCard'
import { CostTrendChart } from './charts/CostTrendChart'

export function ConstructionAnalyticsFeature() {
  const { data, loading, error, fetch } = useConstructionAnalyticsStore()

  useEffect(() => {
    fetch()
  }, [fetch])

  if (loading) {
    return (
      <div className="w-full flex flex-col gap-4 px-6 py-5">
        <div className="h-8 w-48 bg-border-primary animate-pulse rounded" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="h-64 bg-border-primary animate-pulse rounded" />
          <div className="h-64 bg-border-primary animate-pulse rounded" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full flex flex-col gap-4 px-6 py-5">
        <div className="p-4 bg-error-light border border-error-soft rounded text-error text-sm">{error}</div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="w-full flex flex-col gap-4 px-6 py-5">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Metric Analytics</h1>
          <p className="text-xs text-muted-foreground mt-0.5">{data.project.name} · {data.project.unit}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border-primary rounded hover:bg-muted transition-colors text-foreground">
            Filter
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-border-primary rounded hover:bg-muted transition-colors text-foreground">
            Export
          </button>
          <button
            onClick={() => fetch()}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-primary text-primary-foreground rounded hover:opacity-90 transition-opacity"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <OverallProgressCard
          project={data.project}
          milestones={data.milestones}
          progressTrend={data.progressTrend}
        />
        <BudgetBurnCard budget={data.budget} />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <MaterialInventoryCard materials={data.materials} />
        <WorkforceEfficiencyCard workforce={data.workforce} />
        <WeatherImpactCard weather={data.weather} />
      </div>

      {/* Row 3 */}
      <CostTrendChart costTrend={data.costTrend} />
    </div>
  )
}
