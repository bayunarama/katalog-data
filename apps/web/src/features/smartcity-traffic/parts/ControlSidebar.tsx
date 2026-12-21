import { useState, useRef, useEffect } from 'react'
import PerfectScrollbar from 'react-perfect-scrollbar'

const LAYERS = [
  { id: 'traffic', icon: 'ph-traffic-cone', iconClass: 'text-quaternary-base', label: 'Traffic Density' },
  { id: 'transport', icon: 'ph-bus', iconClass: 'text-secondary-base', label: 'Public Transport' },
  { id: 'env', icon: 'ph-leaf', iconClass: 'text-tertiary-base', label: 'AQI / Environment' },
  { id: 'incident', icon: 'ph-warning', iconClass: 'text-error-base', label: 'Incidents' },
]

const MAINTENANCE = [
  { icon: 'ph-lightbulb', iconClass: 'text-warning-base', name: 'Street Light #A-047', loc: 'Jl. Sudirman KM 2.1', status: 'Faulty sensor', statusClass: 'text-warning-base' },
  { icon: 'ph-camera', iconClass: 'text-error-base', name: 'CCTV Node #C-112', loc: 'Bundaran HI', status: 'Offline', statusClass: 'text-error-base' },
  { icon: 'ph-traffic-signal', iconClass: 'text-warning-base', name: 'Traffic Signal #T-009', loc: 'Jl. Thamrin Simpang', status: 'Sync error', statusClass: 'text-warning-base' },
  { icon: 'ph-drop', iconClass: 'text-info-base', name: 'Flood Sensor #F-023', loc: 'Jl. Casablanca', status: 'Calibration needed', statusClass: 'text-info-base' },
  { icon: 'ph-lightbulb', iconClass: 'text-font-secondary', name: 'Street Light #A-081', loc: 'Jl. Gatot Subroto', status: 'Scheduled maint.', statusClass: 'text-font-secondary' },
]

function minutesToTime(minutes: number) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

export function ControlSidebar() {
  const [layerState, setLayerState] = useState<Record<string, boolean>>({
    traffic: true, transport: true, env: true, incident: true,
  })
  const [tlValue, setTlValue] = useState(480)
  const [playing, setPlaying] = useState(false)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setTlValue((v) => {
          if (v >= 1439) { setPlaying(false); return v }
          return v + 5
        })
      }, 100)
    } else {
      if (timerRef.current) clearInterval(timerRef.current)
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [playing])

  return (
    <div className="w-[220px] shrink-0 border-r border-border-primary flex flex-col overflow-hidden bg-sidebar">
      {/* District selector */}
      <div className="p-3 border-b border-border-primary">
        <p className="text-label-sm text-font-placeholder mb-1.5 uppercase tracking-widest">District Filter</p>
        <select className="w-full bg-background-secondary border border-border-primary text-label-sm text-font-primary px-2 py-1.5 focus:outline-none focus:border-primary-base">
          <option>All Districts</option>
          <option>Jakarta Pusat</option>
          <option>Jakarta Selatan</option>
          <option>Jakarta Barat</option>
          <option>Jakarta Utara</option>
          <option>Jakarta Timur</option>
        </select>
        <select className="w-full mt-1.5 bg-background-secondary border border-border-primary text-label-sm text-font-primary px-2 py-1.5 focus:outline-none focus:border-primary-base">
          <option>All Sub-districts</option>
          <option>Gambir</option>
          <option>Menteng</option>
          <option>Tanah Abang</option>
          <option>Kemayoran</option>
        </select>
      </div>

      {/* Overlay layers */}
      <div className="p-3 border-b border-border-primary">
        <p className="text-label-sm text-font-placeholder mb-2 uppercase tracking-widest">Overlay Layers</p>
        <div className="flex flex-col gap-1.5">
          {LAYERS.map((layer) => (
            <label key={layer.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={layerState[layer.id]}
                onChange={(e) => setLayerState((s) => ({ ...s, [layer.id]: e.target.checked }))}
                className="accent-primary"
              />
              <i className={`ph ${layer.icon} text-label-sm ${layer.iconClass}`} />
              <span className="text-label-sm text-font-secondary">{layer.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Time-lapse */}
      <div className="p-3 border-b border-border-primary">
        <p className="text-label-sm text-font-placeholder mb-2 uppercase tracking-widest">Time-Lapse</p>
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-label-sm text-font-secondary">00:00</span>
          <span className="text-label-sm text-primary-base font-mono">{minutesToTime(tlValue)}</span>
          <span className="text-label-sm text-font-secondary">23:59</span>
        </div>
        <input
          type="range"
          min={0}
          max={1439}
          value={tlValue}
          onChange={(e) => setTlValue(Number(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="flex gap-1.5 mt-2">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="flex-1 flex items-center justify-center gap-1 py-1 bg-background-secondary border border-border-primary text-label-sm text-font-secondary hover:text-font-primary hover:border-primary-base transition-colors"
          >
            <i className={`ph ${playing ? 'ph-pause' : 'ph-play'} text-label-sm`} />
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            onClick={() => { setPlaying(false); setTlValue(480) }}
            className="flex items-center justify-center w-8 bg-background-secondary border border-border-primary text-label-sm text-font-secondary hover:text-font-primary transition-colors"
          >
            <i className="ph ph-arrow-counter-clockwise text-label-sm" />
          </button>
        </div>
      </div>

      {/* Maintenance queue */}
      <div className="flex-1 overflow-hidden">
        <PerfectScrollbar className="p-3 h-full">
          <p className="text-label-sm text-font-placeholder mb-2 uppercase tracking-widest">Maintenance Queue</p>
          <div className="flex flex-col gap-1.5">
            {MAINTENANCE.map((item) => (
              <div key={item.name} className="p-2 bg-background-primary border border-border-primary">
                <div className="flex items-start gap-1.5">
                  <i className={`ph ${item.icon} text-label-sm ${item.iconClass} mt-0.5`} />
                  <div>
                    <p className="text-label-sm text-font-primary font-medium">{item.name}</p>
                    <p className="text-label-sm text-font-secondary">{item.loc}</p>
                    <span className={`text-label-sm ${item.statusClass}`}>{item.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PerfectScrollbar>
      </div>
    </div>
  )
}
