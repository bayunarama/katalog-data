import { useState } from 'react'
import { DisasterMap, CommandSidebar, ImpactSummaryWidget, WeatherWidget, EmergencyCallsWidget } from '@/features/disaster-response'
import { useDisasterMapStore } from '@/features/disaster'
import { MAP_STYLE_OPTIONS } from '@/config/map/map-styles.config'
import type { MapStyleKey } from '@/config/map/map-styles.config'

const MAP_STYLE_LABELS: Record<MapStyleKey, string> = {
  dark: 'Dark',
  light: 'Light',
  satellite: 'Satelit',
  'satellite-streets': 'Sat+Jalan',
  streets: 'Jalan',
}

function MapStyleSwitcher() {
  const activeStyle = useDisasterMapStore((s) => s.activeStyle)
  const setActiveStyle = useDisasterMapStore((s) => s.setActiveStyle)

  return (
    <div className="flex gap-1">
      {(Object.keys(MAP_STYLE_OPTIONS) as MapStyleKey[]).map((key) => (
        <button
          key={key}
          onClick={() => setActiveStyle(key)}
          className={`px-2 py-1 text-[10px] font-semibold rounded border transition-colors ${
            activeStyle === key
              ? 'bg-primary/15 border-primary/40 text-primary'
              : 'border-border-primary text-font-secondary hover:text-font-primary hover:border-border-primary/80'
          }`}
        >
          {MAP_STYLE_LABELS[key]}
        </button>
      ))}
    </div>
  )
}

export default function DisasterResponsePage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [widgetsVisible, setWidgetsVisible] = useState(true)

  return (
    <div className="w-full h-full flex flex-col overflow-hidden">
      {/* Top control bar */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-border-primary bg-background-secondary shrink-0 z-10">
        <div className="flex items-center gap-2">
          <i className="ph-fill ph-warning-octagon text-error text-base" />
          <span className="text-label-sm font-bold text-font-primary">Disaster Response</span>
          <span className="rounded-full px-2 py-0.5 text-[9px] font-bold bg-error-light text-error-bold uppercase tracking-widest">
            Siaga Darurat
          </span>
        </div>

        <div className="h-4 w-px bg-border-primary" />

        <MapStyleSwitcher />

        <div className="flex-1" />

        <button
          onClick={() => setWidgetsVisible((v) => !v)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-label-sm transition-colors ${
            widgetsVisible
              ? 'border-primary/30 text-primary bg-primary/10'
              : 'border-border-primary text-font-secondary hover:text-font-primary'
          }`}
        >
          <i className="ph ph-squares-four text-sm" />
          Widget
        </button>

        <button
          onClick={() => setSidebarOpen((v) => !v)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-label-sm transition-colors ${
            sidebarOpen
              ? 'border-primary/30 text-primary bg-primary/10'
              : 'border-border-primary text-font-secondary hover:text-font-primary'
          }`}
        >
          <i className="ph ph-sidebar-simple text-sm" />
          Command
        </button>
      </div>

      {/* Main content: map + sidebar */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Map area */}
        <div className="relative flex-1 min-h-0 min-w-0">
          <DisasterMap />

          {widgetsVisible && (
            <>
              <ImpactSummaryWidget />
              <WeatherWidget />
              <EmergencyCallsWidget />
            </>
          )}
        </div>

        {/* Right command sidebar */}
        <CommandSidebar open={sidebarOpen} onToggle={() => setSidebarOpen((v) => !v)} />
      </div>
    </div>
  )
}
