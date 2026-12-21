import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useMaritimeFleetStore } from '../stores/useMaritimeFleetStore'
import type { MapLayerId } from '../stores/useMaritimeFleetStore'
import type { TPortCongestion, TAnomaly } from '@/types/maritime-fleet'

function congestionColor(status: TPortCongestion['status']): string {
  const map = { low: 'bg-success-base', moderate: 'bg-tertiary-base', high: 'bg-warning-base', critical: 'bg-error-base' }
  return map[status]
}
function congestionText(status: TPortCongestion['status']): string {
  const map = { low: 'text-success-base', moderate: 'text-tertiary-base', high: 'text-warning-base', critical: 'text-error-base' }
  return map[status]
}

const OVERLAY_PANEL_CLASS =
  'bg-card backdrop-blur-sm border border-border-primary font-sans'

const LAYER_DEFS: { id: MapLayerId; icon: string; label: string }[] = [
  { id: 'weather',     icon: 'ph-cloud-lightning', label: 'Weather / Swell' },
  { id: 'routes',      icon: 'ph-path',            label: 'Shipping Routes' },
  { id: 'chokepoints', icon: 'ph-map-pin',          label: 'Chokepoints'    },
  { id: 'geofence',    icon: 'ph-polygon',          label: 'Geofence Zones' },
]

export function LayerControlPanel() {
  const { activeLayers, toggleLayer } = useMaritimeFleetStore()

  return (
    <div className={`${OVERLAY_PANEL_CLASS} p-2 flex flex-col gap-1`} style={{ minWidth: 148 }}>
      <p className="text-label-sm font-semibold text-font-secondary px-1 mb-0.5">MAP LAYERS</p>
      {LAYER_DEFS.map(({ id, icon, label }) => {
        const on = activeLayers[id]
        return (
          <button
            key={id}
            onClick={() => toggleLayer(id)}
            className={`flex items-center gap-1.5 px-2.5 py-1 border text-label-sm font-semibold cursor-pointer transition-colors ${
              on
                ? 'border-primary-base text-primary-base bg-transparent hover:bg-primary-base/10'
                : 'border-border-primary text-font-secondary bg-transparent hover:bg-muted'
            }`}
          >
            <i className={`ph ${icon}`} style={{ fontSize: 11 }} />
            {label}
          </button>
        )
      })}
    </div>
  )
}

export function FleetStatusWidget() {
  const data = useMaritimeFleetStore((s) => s.data)
  const s = data?.summary

  return (
    <div className={`${OVERLAY_PANEL_CLASS} p-3`} style={{ width: 216 }}>
      <p className="text-label-sm font-semibold text-font-secondary mb-2">FLEET STATUS</p>
      <div className="flex items-center gap-2">
        <div className="shrink-0 flex flex-col gap-1 flex-1">
          {[
            { dot: 'bg-success-base', label: 'In Transit', value: s?.inTransit ?? 0, textClass: 'text-font-primary' },
            { dot: 'bg-info-base', label: 'Anchored', value: s?.anchored ?? 0, textClass: 'text-font-primary' },
            { dot: 'bg-warning-base', label: 'Delayed', value: s?.delayed ?? 0, textClass: 'text-warning-base' },
            { dot: 'bg-error-base', label: 'Critical', value: s?.critical ?? 0, textClass: 'text-error-base' },
          ].map(({ dot, label, value, textClass }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-body-sm text-font-secondary">
                <span className={`w-2 h-2 rounded-full inline-block ${dot}`} />
                {label}
              </span>
              <span className={`text-label-sm font-bold ${textClass}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function PortCongestionWidget() {
  const data = useMaritimeFleetStore((s) => s.data)

  return (
    <div className={`${OVERLAY_PANEL_CLASS} p-3`} style={{ width: 216 }}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-label-sm font-semibold text-font-secondary">PORT CONGESTION</p>
        <Badge className="px-1.5 py-0.5 text-label-sm bg-warning-light text-warning-base font-medium border-0 rounded-none">HIGH</Badge>
      </div>
      <div className="flex flex-col gap-1.5">
        {(data?.portCongestion ?? []).map((p) => (
          <div key={p.port} className="flex items-center justify-between gap-2">
            <span className="text-body-sm text-font-secondary shrink-0" style={{ width: 80 }}>{p.port}</span>
            <div className="flex-1 h-1 bg-background-primary overflow-hidden">
              <div className={`h-full ${congestionColor(p.status)}`} style={{ width: `${p.percentage}%` }} />
            </div>
            <span className={`text-label-sm font-semibold shrink-0 text-right ${congestionText(p.status)}`} style={{ width: 32 }}>
              {p.port === 'Suez Queue' ? `${Math.round(p.percentage / 4)} Q` : `${p.percentage}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function CiiRatingWidget() {
  return (
    <div className={`${OVERLAY_PANEL_CLASS} p-3`} style={{ width: 216 }}>
      <p className="text-label-sm font-semibold text-font-secondary mb-2">CII RATING — FLEET AVG</p>
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center shrink-0 border-2 border-secondary-base" style={{ width: 56, height: 56 }}>
          <span className="text-h5 font-bold text-secondary-base">B+</span>
        </div>
        <div className="flex flex-col gap-1">
          {[
            { color: 'bg-success-base', label: 'A: 12%' },
            { color: 'bg-secondary-base', label: 'B: 41%' },
            { color: 'bg-tertiary-base', label: 'C: 33%' },
            { color: 'bg-error-base', label: 'D/E: 14%' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className={`inline-block w-3 h-2 ${color}`} />
              <span className="text-body-sm text-font-secondary">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 pt-2 border-t border-border-primary flex items-center justify-between">
        <span className="text-body-sm text-font-secondary">Avg Emission</span>
        <span className="text-label-md font-semibold text-secondary-base">8.24 gCO₂/t·nm</span>
      </div>
    </div>
  )
}

export function AnomalyDetectionWidget() {
  const data = useMaritimeFleetStore((s) => s.data)
  const setFocused = useMaritimeFleetStore((s) => s.setFocusedVessel)

  const anomalies = data?.anomalies ?? []

  return (
    <div className={`${OVERLAY_PANEL_CLASS} p-3`} style={{ width: 258 }}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-label-sm font-semibold text-font-secondary flex items-center gap-1.5">
          <i className="ph ph-warning-octagon text-error-base" style={{ fontSize: 13 }} />
          ANOMALY DETECTED
        </p>
        <Badge className="px-1.5 py-0.5 text-label-sm bg-error-light text-error-base font-medium border-0 rounded-none">
          {anomalies.length} Active
        </Badge>
      </div>
      <div className="flex flex-col gap-1.5">
        {anomalies.map((a: TAnomaly) => (
          <Button
            key={a.vesselName}
            variant="ghost"
            onClick={() => setFocused(a.vesselName)}
            className={`w-full h-auto flex items-start gap-2 p-2 rounded-none border justify-start text-left ${
              a.severity === 'error'
                ? 'border-error-soft bg-error-light hover:border-error-base hover:bg-error-light'
                : 'border-warning-soft bg-warning-light hover:border-warning-base hover:bg-warning-light'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 mt-0.5 ${a.severity === 'error' ? 'bg-error-base' : 'bg-warning-base'}`}
            />
            <div className="min-w-0">
              <p className={`text-label-sm font-semibold ${a.severity === 'error' ? 'text-error-base' : 'text-warning-base'}`}>
                {a.vesselName}
              </p>
              <p className="text-body-sm font-normal text-font-secondary break-words whitespace-normal">{a.description}</p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  )
}

export function MapLegend() {
  return (
    <div className={`${OVERLAY_PANEL_CLASS} px-4 py-2 flex items-center gap-4 whitespace-nowrap`}>
      <span className="text-label-sm font-semibold text-font-secondary">VESSEL</span>
      {[
        { color: 'bg-primary-base', label: 'Container' },
        { color: 'bg-secondary-base', label: 'Tanker' },
        { color: 'bg-tertiary-base', label: 'Bulk' },
        { color: 'bg-error-base', label: 'Critical' },
      ].map(({ color, label }) => (
        <span key={label} className="flex items-center gap-1.5 text-body-sm text-font-secondary">
          <span className={`w-2.5 h-2.5 rounded-full inline-block ${color}`} />
          {label}
        </span>
      ))}
      <div className="w-px h-4 bg-border-primary" />
      <span className="text-label-sm font-semibold text-font-secondary">WEATHER</span>
      <span className="flex items-center gap-1.5 text-body-sm text-font-secondary">
        <span className="inline-block w-3 h-3 border border-quaternary-soft" style={{ background: 'rgba(255,100,51,0.3)' }} />
        Storm Zone
      </span>
      <span className="flex items-center gap-1.5 text-body-sm text-font-secondary">
        <span className="inline-block w-3 h-3 border border-tertiary-soft" style={{ background: 'rgba(255,184,31,0.25)' }} />
        Swell Zone
      </span>
    </div>
  )
}
