import { useState } from 'react'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { Slider } from '@/components/ui/slider'
import {
  useDisasterLayerStore,
  useDisasterMapStore,
  useIncidentStore,
  DISASTER_LAYERS_BY_GROUP,
  GROUP_LABELS,
  GROUP_ORDER,
  type LayerGroup,
  type LayerId,
  type TShelter,
} from '@/features/disaster'

// ── Layer Control Panel ────────────────────────────────────────────────────

function LayerControlPanel() {
  const layers = useDisasterLayerStore((s) => s.layers)
  const layerOpacity = useDisasterLayerStore((s) => s.layerOpacity)
  const { toggleLayer, toggleGroup, setLayerOpacity } = useDisasterLayerStore()

  return (
    <div className="flex flex-col gap-3">
      {GROUP_ORDER.map((group) => {
        const items = DISASTER_LAYERS_BY_GROUP[group]
        if (!items?.length) return null
        const cfg = GROUP_LABELS[group]
        const groupIds = items.map((l) => l.id as LayerId)
        const allVisible = groupIds.every((id) => layers[id] !== false)

        return (
          <div key={group}>
            <div className="flex items-center gap-2 mb-1.5">
              <i className={`ph ph-${cfg.icon} text-font-secondary text-xs`} />
              <span className="text-[9px] font-semibold text-font-primary uppercase tracking-wider">{cfg.label}</span>
              <button
                onClick={() => toggleGroup(groupIds)}
                className={`ml-auto text-[9px] px-1.5 py-0.5 rounded border transition-colors ${allVisible ? 'border-primary/30 text-primary bg-primary/10' : 'border-border-primary text-font-secondary'}`}
              >
                {allVisible ? 'Semua' : 'Tidak Ada'}
              </button>
            </div>
            <div className="flex flex-col gap-1">
              {items.map((layer) => {
                const visible = layers[layer.id as LayerId] !== false
                const opacity = layerOpacity[layer.id as LayerId] ?? 1

                return (
                  <div key={layer.id} className="rounded border border-border-primary/50 px-2 py-1.5 bg-background-primary/40">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleLayer(layer.id as LayerId)}
                        className={`flex-shrink-0 w-4 h-4 rounded border transition-colors flex items-center justify-center ${visible ? 'bg-primary border-primary' : 'border-border-primary'}`}
                      >
                        {visible && <i className="ph-fill ph-check text-white" style={{ fontSize: '10px' }} />}
                      </button>
                      {layer.icon && <i className={`ph ph-${layer.icon} text-font-secondary text-xs`} />}
                      <span className="text-[10px] text-font-primary flex-1">{layer.label}</span>
                    </div>
                    {visible && (
                      <div className="mt-1.5 px-0.5">
                        <div className="flex justify-between mb-0.5">
                          <span className="text-[10px] text-font-disabled">Transparansi</span>
                          <span className="text-[10px] text-font-secondary">{Math.round(opacity * 100)}%</span>
                        </div>
                        <Slider
                          min={0}
                          max={1}
                          step={0.05}
                          value={[opacity]}
                          onValueChange={([v]) => setLayerOpacity(layer.id as LayerId, v)}
                          className="h-1"
                        />
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ── Evacuation Route Optimizer ─────────────────────────────────────────────

function EvacuationOptimizer() {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')

  const routes = [
    { id: 'r1', name: 'Jalur A — Gatot Subroto', eta: '18 mnt', distance: '4.2 km', status: 'open', risk: 'low' },
    { id: 'r2', name: 'Jalur B — Tol Dalam Kota', eta: '12 mnt', distance: '6.8 km', status: 'open', risk: 'low' },
    { id: 'r3', name: 'Jalur C — Jl. Mangga Besar', eta: '—', distance: '2.1 km', status: 'blocked', risk: 'critical' },
  ]

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2">
        <div className="relative">
          <i className="ph ph-map-pin absolute left-2.5 top-1/2 -translate-y-1/2 text-font-secondary text-sm" />
          <input
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            placeholder="Titik asal evakuasi..."
            className="w-full pl-8 pr-3 py-1.5 text-label-sm bg-background-primary border border-border-primary rounded text-font-primary placeholder:text-font-disabled focus:outline-none focus:border-primary"
          />
        </div>
        <div className="relative">
          <i className="ph ph-flag-checkered absolute left-2.5 top-1/2 -translate-y-1/2 text-font-secondary text-sm" />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Titik tujuan (pengungsian)..."
            className="w-full pl-8 pr-3 py-1.5 text-label-sm bg-background-primary border border-border-primary rounded text-font-primary placeholder:text-font-disabled focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        {routes.map((r) => (
          <div
            key={r.id}
            className={`rounded border px-2.5 py-2 ${r.status === 'blocked' ? 'border-error/30 bg-error/5 opacity-60' : 'border-border-primary bg-background-primary/40 cursor-pointer hover:border-primary/40'}`}
          >
            <div className="flex items-center gap-2 mb-0.5">
              <i className={`ph-fill ph-${r.status === 'blocked' ? 'x-circle' : 'check-circle'} text-sm ${r.status === 'blocked' ? 'text-error' : 'text-success'}`} />
              <span className="text-[10px] text-font-primary flex-1">{r.name}</span>
            </div>
            <div className="flex gap-3 pl-5">
              <span className="text-[10px] text-font-disabled">{r.distance}</span>
              <span className="text-[10px] text-font-secondary font-medium">{r.eta}</span>
              {r.status === 'blocked' && <span className="text-[10px] text-error">Terblokir</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Shelter Occupancy ──────────────────────────────────────────────────────

function ShelterOccupancy() {
  const shelters = useIncidentStore((s) => s.shelters)
  const setZoomTarget = useDisasterMapStore((s) => s.setZoomTarget)

  return (
    <div className="flex flex-col gap-1.5">
      {shelters.map((s: TShelter) => {
        const pct = (s.occupied / s.capacity) * 100
        const isFull = s.status === 'full'
        const barColor = pct >= 90 ? 'bg-error' : pct >= 70 ? 'bg-warning' : 'bg-success'

        return (
          <button
            key={s.id}
            onClick={() => setZoomTarget({ lngLat: s.lngLat, zoom: 15 })}
            className="text-left rounded border border-border-primary bg-background-primary/40 px-2.5 py-2 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-center gap-2 mb-1">
              <i className={`ph-fill ph-house-simple text-sm ${isFull ? 'text-error' : 'text-info'}`} />
              <span className="text-[10px] text-font-primary flex-1 truncate">{s.name}</span>
              {isFull && (
                <span className="text-[9px] font-bold text-error bg-error/10 px-1 rounded">PENUH</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-background-secondary overflow-hidden">
                <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${pct}%` }} />
              </div>
              <span className="text-[10px] text-font-secondary whitespace-nowrap">
                {s.occupied.toLocaleString('id-ID')} / {s.capacity.toLocaleString('id-ID')}
              </span>
            </div>
          </button>
        )
      })}
    </div>
  )
}

// ── Time Slider ────────────────────────────────────────────────────────────

function TimeSliderPanel() {
  const value = useDisasterMapStore((s) => s.timeSliderValue)
  const setValue = useDisasterMapStore((s) => s.setTimeSliderValue)

  const hours = Array.from({ length: 13 }, (_, i) => `${(8 + i).toString().padStart(2, '0')}:00`)
  const currentHour = hours[Math.floor((value / 100) * (hours.length - 1))]

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] text-font-secondary">Waktu Rekam</span>
        <span className="text-[10px] font-bold text-primary font-mono">{currentHour}</span>
      </div>
      <Slider
        min={0}
        max={100}
        step={1}
        value={[value]}
        onValueChange={([v]) => setValue(v)}
      />
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-font-disabled">08:00</span>
        <span className="text-[10px] text-font-disabled">20:00</span>
      </div>
      <div className="mt-3 flex gap-2">
        <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded border border-border-primary text-label-sm text-font-secondary hover:text-font-primary hover:border-primary/40 transition-colors">
          <i className="ph ph-skip-back text-sm" />
          Reset
        </button>
        <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded border border-border-primary text-label-sm text-font-secondary hover:text-font-primary hover:border-primary/40 transition-colors">
          <i className="ph ph-play text-sm" />
          Putar
        </button>
      </div>
      <p className="text-[10px] text-font-disabled mt-2 text-center">
        Geser untuk melihat perkembangan bencana per jam
      </p>
    </div>
  )
}

// ── Broadcast Zone ─────────────────────────────────────────────────────────

function BroadcastPanel() {
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  function handleSend() {
    if (!message.trim()) return
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setMessage('')
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] text-font-secondary">Kirim peringatan darurat ke semua warga dalam zona bahaya yang dipilih pada peta.</p>
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ketik pesan siaran darurat..."
        rows={3}
        className="w-full px-3 py-2 text-label-sm bg-background-primary border border-border-primary rounded text-font-primary placeholder:text-font-disabled resize-none focus:outline-none focus:border-primary"
      />
      <div className="flex gap-2">
        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded bg-error text-white text-label-sm font-semibold disabled:opacity-40 hover:bg-error/90 transition-colors"
        >
          <i className="ph-fill ph-broadcast text-sm" />
          Siaran Darurat
        </button>
      </div>
      {sent && (
        <div className="flex items-center gap-2 text-success text-label-sm">
          <i className="ph-fill ph-check-circle text-sm" />
          Pesan berhasil dikirim ke zona terdampak
        </div>
      )}
    </div>
  )
}

// ── Main CommandSidebar ────────────────────────────────────────────────────

type SidebarSection = 'layer' | 'evac' | 'shelter' | 'time' | 'broadcast'

const SECTIONS: { id: SidebarSection; icon: string; label: string }[] = [
  { id: 'layer', icon: 'stack', label: 'Kontrol Layer' },
  { id: 'evac', icon: 'navigation-arrow', label: 'Jalur Evakuasi' },
  { id: 'shelter', icon: 'house-simple', label: 'Kapasitas Posko' },
  { id: 'time', icon: 'clock-clockwise', label: 'Time Slider' },
  { id: 'broadcast', icon: 'broadcast', label: 'Siaran Darurat' },
]

interface CommandSidebarProps {
  open: boolean
  onToggle: () => void
}

export function CommandSidebar({ open, onToggle }: CommandSidebarProps) {
  const [activeSection, setActiveSection] = useState<SidebarSection>('layer')

  return (
    <div className="relative flex shrink-0 h-full">
      {/* Toggle tab */}
      <button
        onClick={onToggle}
        className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-6 h-12 rounded-l border border-r-0 border-border-primary bg-background-secondary text-font-secondary hover:text-font-primary transition-colors"
      >
        <i className={`ph ph-caret-${open ? 'right' : 'left'} text-sm`} />
      </button>

      {open && (
        <div className="flex w-[280px] h-full border-l border-border-primary bg-background-secondary flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-border-primary shrink-0">
            <i className="ph-fill ph-shield-warning text-primary text-sm" />
            <span className="text-[11px] font-semibold text-font-primary">Command & Control</span>
          </div>

          {/* Section tabs */}
          <div className="flex overflow-x-auto border-b border-border-primary shrink-0">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                title={s.label}
                className={`flex flex-col items-center justify-center gap-0.5 px-2.5 py-1.5 text-[8px] font-semibold uppercase tracking-wide whitespace-nowrap transition-colors shrink-0 border-b-2 ${
                  activeSection === s.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-font-secondary hover:text-font-primary'
                }`}
              >
                <i className={`ph ph-${s.icon} text-sm`} />
                <span className="hidden sm:block">{s.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Section label */}
          <div className="px-3 py-1.5 border-b border-border-primary shrink-0">
            <span className="text-[10px] font-semibold text-font-primary">
              {SECTIONS.find((s) => s.id === activeSection)?.label}
            </span>
          </div>

          {/* Section content */}
          <PerfectScrollbar className="flex-1 px-3 py-3">
            {activeSection === 'layer' && <LayerControlPanel />}
            {activeSection === 'evac' && <EvacuationOptimizer />}
            {activeSection === 'shelter' && <ShelterOccupancy />}
            {activeSection === 'time' && <TimeSliderPanel />}
            {activeSection === 'broadcast' && <BroadcastPanel />}
          </PerfectScrollbar>
        </div>
      )}
    </div>
  )
}
