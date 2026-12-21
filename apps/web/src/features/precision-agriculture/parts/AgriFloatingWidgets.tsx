import PerfectScrollbar from 'react-perfect-scrollbar'
import { useAgricultureStore } from '@/stores/useAgricultureStore'

function StatPill({ icon, label, value, color }: { icon: string; label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-2 bg-card/90 border border-border-primary px-3 py-2">
      <i className={`ph-fill ph-${icon} text-sm`} style={{ color }} />
      <div className="flex flex-col">
        <span className="text-label-sm text-font-secondary leading-none">{label}</span>
        <span className="text-label-md font-bold text-font-primary leading-snug">{value}</span>
      </div>
    </div>
  )
}

export function AgriFloatingWidgets() {
  const { overview, pestAlerts } = useAgricultureStore()

  if (!overview) return null

  const criticalAlerts = pestAlerts.filter((a) => a.severity === 'critical')
  const warningAlerts = pestAlerts.filter((a) => a.severity === 'warning')

  return (
    <>
      {/* Top-right — Yield & Water Stress */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 w-52">
        {/* Yield Estimation */}
        <div className="bg-card/90 border border-border-primary">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-border-primary">
            <i className="ph-fill ph-grain text-xs text-secondary-base" />
            <span className="text-label-sm font-semibold text-font-primary">Estimasi Panen</span>
          </div>
          <div className="px-3 py-2 flex flex-col gap-1">
            <div className="text-h5 font-bold text-secondary-base">
              {overview.avgNdviScore >= 0.7 ? '6.2' : overview.avgNdviScore >= 0.4 ? '4.1' : '2.3'}
              <span className="text-label-sm font-regular text-font-secondary ml-1">ton/ha</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-label-sm text-font-secondary">NDVI Rata-rata:</span>
              <span className="text-label-sm font-semibold text-font-primary">
                {overview.avgNdviScore.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Water Stress Index */}
        <div className="bg-card/90 border border-border-primary">
          <div className="flex items-center gap-2 px-3 py-2 border-b border-border-primary">
            <i className="ph-fill ph-drop text-xs text-info-base" />
            <span className="text-label-sm font-semibold text-font-primary">Water Stress Index</span>
          </div>
          <div className="px-3 py-2">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-h5 font-bold text-tertiary-base">{overview.waterStressAreaPct}%</span>
              <span className="text-label-sm text-font-secondary">area kritis</span>
            </div>
            <div className="w-full h-1.5 bg-background-primary overflow-hidden">
              <div
                className="h-full bg-tertiary-base transition-all"
                style={{ width: `${overview.waterStressAreaPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-right — Pest Alerts */}
      <div className="absolute bottom-12 right-4 z-10 w-64">
        <div className="bg-card/90 border border-border-primary flex flex-col max-h-48 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 border-b border-border-primary flex-shrink-0">
            <div className="flex items-center gap-2">
              <i className="ph-fill ph-warning-circle text-xs text-error-base" />
              <span className="text-label-sm font-semibold text-font-primary">Pest & Disease Alerts</span>
            </div>
            <div className="flex items-center gap-1">
              {criticalAlerts.length > 0 && (
                <span className="px-1.5 py-0.5 text-label-sm font-semibold bg-error-base text-white">
                  {criticalAlerts.length}
                </span>
              )}
              {warningAlerts.length > 0 && (
                <span className="px-1.5 py-0.5 text-label-sm font-semibold bg-warning-base text-background-primary">
                  {warningAlerts.length}
                </span>
              )}
            </div>
          </div>
          <PerfectScrollbar>
            {pestAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-2 px-3 py-2 border-b border-border-primary last:border-b-0 hover:bg-background-primary transition-colors"
              >
                <i
                  className={`ph-fill ph-${alert.severity === 'critical' ? 'warning-octagon' : alert.severity === 'warning' ? 'warning' : 'info'} text-sm mt-0.5`}
                  style={{
                    color:
                      alert.severity === 'critical'
                        ? '#ef4444'
                        : alert.severity === 'warning'
                        ? '#f97316'
                        : '#3b82f6',
                  }}
                />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="text-label-sm font-semibold text-font-primary truncate">
                    {alert.type}
                  </span>
                  <span className="text-label-sm text-font-secondary truncate">{alert.zoneName}</span>
                </div>
              </div>
            ))}
          </PerfectScrollbar>
        </div>
      </div>

      {/* Bottom-left stats row */}
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
        <StatPill icon="map-trifold" label="Total Lahan" value={`${overview.totalAreaHa.toLocaleString()} ha`} color="#60C8F0" />
        <StatPill icon="tractor" label="Mesin Aktif" value={`${overview.activeMachines}`} color="#2EA38C" />
        <StatPill icon="warning-circle" label="Alert Aktif" value={`${overview.activeAlerts}`} color="#ef4444" />
      </div>
    </>
  )
}
