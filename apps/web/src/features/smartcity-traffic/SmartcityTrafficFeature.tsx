import { useState } from 'react'
import { KpiCards } from './cards/KpiCards'
import { ControlSidebar } from './parts/ControlSidebar'
import { TrafficMapPanel } from './parts/TrafficMapPanel'
import { RightPanel } from './parts/RightPanel'

export function SmartcityTrafficFeature() {
  const [emergency, setEmergency] = useState(false)

  return (
    <div className="relative flex flex-col min-h-0 h-full">
      {/* Emergency banner */}
      {emergency && (
        <div
          className="fixed inset-0 z-20 pointer-events-none"
          style={{ border: '3px solid var(--error-base)', boxShadow: 'inset 0 0 60px rgba(190,35,35,0.15)' }}
        >
          <div className="absolute top-14 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 bg-error-base text-font-on-accent text-label-sm font-semibold tracking-widest uppercase">
            <i className="ph-bold ph-siren text-label-sm animate-pulse" />
            Emergency Mode Active — Ambulance &amp; Fire Routes Prioritized
          </div>
        </div>
      )}

      {/* Page header */}
      <div className="flex items-center justify-between px-4 h-12 border-b border-border-primary bg-card shrink-0">
        <div className="flex items-center gap-3">
          <i className="ph-bold ph-city text-body-lg text-primary-base" />
          <span className="text-body-md font-semibold text-font-primary">Smart City — Infrastructure &amp; Traffic</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-success-base animate-pulse" />
            <span className="text-label-sm text-font-secondary">Live Feed</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-label-sm text-font-placeholder">Emergency Mode</span>
            <button
              onClick={() => setEmergency((v) => !v)}
              className={`relative w-10 h-5 rounded-full border transition-colors ${emergency ? 'bg-primary-base border-primary-base' : 'bg-background-primary border-border-secondary'}`}
            >
              <span
                className={`absolute top-0.5 w-3.5 h-3.5 rounded-full transition-all ${emergency ? 'left-[22px] bg-white' : 'left-0.5 bg-font-secondary'}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* KPI row */}
      <KpiCards />

      {/* Main content */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <ControlSidebar />
        <TrafficMapPanel />
        <RightPanel />
      </div>
    </div>
  )
}
