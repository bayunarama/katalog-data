import { CullingEfficiencyCard } from './cards/CullingEfficiencyCard'
import { BaselineUtilityCard } from './cards/BaselineUtilityCard'
import { HeartRateZoneCard } from './cards/HeartRateZoneCard'

export function KpiDashboardFeature() {
  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 px-6 py-6">
      {/* Page header */}
      <div className="flex flex-col gap-1">
        <h1 className="text-h4 font-bold text-font-primary">Domain KPI Analytics</h1>
        <p className="text-body-lg font-regular text-font-secondary">
          Specialized metric cards with conditional data indicators
        </p>
      </div>

      {/* 3-column metric card grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <CullingEfficiencyCard efficiencyRatio={8.5} storageWasteGB={42.1} />
        <BaselineUtilityCard baseloadWatts={185} applianceStandbyWatts={45} />
        <HeartRateZoneCard zone2Pct={78.2} hrRecoveryBpm={45} zones={[8, 46, 26, 14, 6]} />
      </div>

      {/* Variant showcase — boundary states */}
      <div className="flex flex-col gap-2">
        <span className="text-label-md font-semibold text-font-secondary uppercase tracking-normal">
          Conditional Color States
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {/* Culling: high ratio warning */}
          <CullingEfficiencyCard efficiencyRatio={24.0} storageWasteGB={87.3} />
          {/* Energy: anomaly orange */}
          <BaselineUtilityCard baseloadWatts={320} applianceStandbyWatts={110} />
          {/* HR: dangerous Zone 5 */}
          <HeartRateZoneCard zone2Pct={31.0} hrRecoveryBpm={28} zones={[3, 12, 28, 42, 15]} />
        </div>
      </div>
    </div>
  )
}
