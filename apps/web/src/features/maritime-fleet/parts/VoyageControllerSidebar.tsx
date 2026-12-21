import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useMaritimeFleetStore } from '../stores/useMaritimeFleetStore'
import type { VesselType } from '@/types/maritime-fleet'

const VESSEL_TYPES: { label: string; value: VesselType | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Container', value: 'container' },
  { label: 'Tanker', value: 'tanker' },
  { label: 'Bulk', value: 'bulk' },
]

function delayBadgeClass(hours: number): string {
  return hours >= 24
    ? 'bg-error-light text-error-base border-0 rounded-none px-1.5 py-0.5 text-label-sm font-medium'
    : 'bg-warning-light text-warning-base border-0 rounded-none px-1.5 py-0.5 text-label-sm font-medium'
}

export function VoyageControllerSidebar() {
  const {
    data,
    sidebarOpen,
    activeVesselFilter,
    fuelOptEnabled,
    setVesselFilter,
    toggleFuelOpt,
    setFocusedVessel,
  } = useMaritimeFleetStore()

  const [searchQuery, setSearchQuery] = useState('')
  const [pbValue, setPbValue] = useState(29)
  const [pbPlaying, setPbPlaying] = useState(false)
  const pbTimer = useRef<ReturnType<typeof setInterval> | null>(null)

  const pbDates = Array.from({ length: 30 }, (_, i) => {
    const d = new Date('2026-05-20')
    d.setDate(d.getDate() - (29 - i))
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  })

  useEffect(() => {
    if (pbPlaying) {
      pbTimer.current = setInterval(() => {
        setPbValue((v) => {
          if (v >= 29) {
            setPbPlaying(false)
            return 29
          }
          return v + 1
        })
      }, 700)
    } else {
      if (pbTimer.current) clearInterval(pbTimer.current)
    }
    return () => {
      if (pbTimer.current) clearInterval(pbTimer.current)
    }
  }, [pbPlaying])

  const etaVessels = data?.vessels.filter((v) => v.delayHours && v.delayHours > 0) ?? []
  const filteredEta = etaVessels.filter((v) => {
    const q = searchQuery.toLowerCase()
    if (!q) return true
    return v.name.toLowerCase().includes(q) || v.imo.includes(q) || v.type.includes(q)
  })

  if (!sidebarOpen) return null

  return (
    <aside
      className="bg-sidebar border-r border-border-primary flex flex-col shrink-0 z-10 min-h-0 overflow-hidden transition-all duration-200"
      style={{ width: 300 }}
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-border-primary flex items-center justify-between shrink-0">
        <span className="text-label-md font-semibold text-font-primary flex items-center gap-2">
          <i className="ph ph-sliders-horizontal text-primary-base" style={{ fontSize: 14 }} />
          Voyage Controller
        </span>
        <span className="text-body-sm text-font-secondary">{data?.summary.total ?? 0} active</span>
      </div>

      {/* Search + type filter */}
      <div className="px-4 py-3 border-b border-border-primary shrink-0">
        <div className="relative mb-2">
          <i
            className="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-font-secondary"
            style={{ fontSize: 13 }}
          />
          <Input
            type="text"
            placeholder="Vessel name, IMO, cargo type…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-background-primary border-border-primary text-body-sm text-font-primary placeholder:text-font-placeholder focus-visible:ring-0 focus-visible:border-primary-base rounded-none"
          />
        </div>
        <div className="flex gap-1">
          {VESSEL_TYPES.map(({ label, value }) => (
            <Button
              key={value}
              variant="ghost"
              size="sm"
              onClick={() => setVesselFilter(value)}
              className={`flex-1 h-7 px-1.5 text-label-sm font-medium rounded-none border transition-colors ${
                activeVesselFilter === value
                  ? 'border-primary-base bg-primary-base text-font-on-accent font-semibold hover:bg-primary-base hover:text-font-on-accent'
                  : 'border-border-primary text-font-secondary hover:bg-muted hover:text-font-primary'
              }`}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Fuel Optimization */}
      <div className="px-4 py-3 border-b border-border-primary shrink-0">
        <div className="flex items-center justify-between mb-1">
          <span className="text-label-md font-semibold text-font-primary flex items-center gap-2">
            <i className="ph ph-leaf text-secondary-base" style={{ fontSize: 14 }} />
            Fuel Optimization
          </span>
          <button
            onClick={toggleFuelOpt}
            className={`relative shrink-0 cursor-pointer border transition-colors ${
              fuelOptEnabled
                ? 'bg-secondary-base border-secondary-base'
                : 'bg-background-primary border-border-primary'
            }`}
            style={{ width: 36, height: 20 }}
            aria-checked={fuelOptEnabled}
            role="switch"
            aria-label="Toggle fuel optimization"
          >
            <span
              className={`absolute top-0.5 transition-transform ${fuelOptEnabled ? 'bg-font-on-accent' : 'bg-font-secondary'}`}
              style={{
                left: 2,
                width: 14,
                height: 14,
                transform: fuelOptEnabled ? 'translateX(16px)' : 'translateX(0)',
              }}
            />
          </button>
        </div>
        <p className="text-body-sm text-font-secondary">
          Eco-speed recommendations based on current ocean currents
        </p>
        {fuelOptEnabled && (
          <div className="mt-2 px-2 py-1.5 bg-secondary-soft border border-secondary-soft">
            <p className="text-label-sm font-semibold text-secondary-base">Eco-Speed Active</p>
            <p className="text-body-sm text-font-secondary mt-0.5">
              Recommended 12.5 kn · saves ~18% fuel vs current avg
            </p>
          </div>
        )}
      </div>

      {/* ETA Drift header */}
      <div className="px-4 py-2.5 border-b border-border-primary flex items-center justify-between shrink-0">
        <span className="text-label-md font-semibold text-font-primary flex items-center gap-2">
          <i className="ph ph-clock-countdown text-error-base" style={{ fontSize: 14 }} />
          ETA Drift Alerts
        </span>
        <Badge className="px-1.5 py-0.5 text-label-sm bg-error-light text-error-base font-medium border-0 rounded-none">
          {filteredEta.length}
        </Badge>
      </div>

      {/* ETA list */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        {filteredEta.map((vessel) => (
            <div
              key={vessel.id}
              className="px-4 py-3 border-b border-border-primary cursor-pointer hover:bg-muted"
              onClick={() => setFocusedVessel(vessel.name)}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div>
                  <p className="text-label-md font-semibold text-font-primary">{vessel.name}</p>
                  <p className="text-body-sm text-font-secondary">
                    IMO {vessel.imo} · {vessel.type.charAt(0).toUpperCase() + vessel.type.slice(1)}
                  </p>
                </div>
                {vessel.delayHours && (
                  <span className={`shrink-0 ${delayBadgeClass(vessel.delayHours)}`}>
                    +{vessel.delayHours}h
                  </span>
                )}
              </div>
              {vessel.delayReason && (
                <div className="flex items-center gap-1.5 text-body-sm text-font-secondary">
                  <i className="ph ph-cloud-lightning text-warning-base" style={{ fontSize: 12 }} />
                  {vessel.delayReason}
                </div>
              )}
              <div className="flex items-center gap-1.5 mt-1">
                <Badge className="px-1.5 py-0.5 text-label-sm bg-neutral-soft text-font-secondary font-medium border-0 rounded-none">
                  {vessel.route}
                </Badge>
                <Badge className="px-1.5 py-0.5 text-label-sm bg-neutral-soft text-font-secondary font-medium border-0 rounded-none">
                  ETA {vessel.eta}
                </Badge>
              </div>
            </div>
        ))}
      </div>

      {/* Track Playback */}
      <div className="px-4 py-3 border-t border-border-primary shrink-0">
        <div className="flex items-center justify-between mb-2">
          <span className="text-label-md font-semibold text-font-primary flex items-center gap-2">
            <i className="ph ph-clock-counter-clockwise text-tertiary-base" style={{ fontSize: 14 }} />
            Track Playback
          </span>
          <span className="text-body-sm text-font-secondary font-mono">{pbDates[pbValue]}</span>
        </div>
        <input
          type="range"
          min={0}
          max={29}
          value={pbValue}
          onChange={(e) => setPbValue(+e.target.value)}
          className="w-full mb-2 accent-primary-base"
        />
        <div className="flex items-center justify-between">
          <span className="text-body-sm text-font-secondary">−30 days</span>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPbValue((v) => Math.max(0, v - 1))}
              className="w-6 h-6 rounded-none border border-border-primary text-font-secondary hover:text-primary-base hover:bg-muted"
            >
              <i className="ph-bold ph-skip-back" style={{ fontSize: 11 }} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPbPlaying((v) => !v)}
              className="w-6 h-6 rounded-none border border-border-primary text-font-secondary hover:text-primary-base hover:bg-muted"
            >
              <i className={`ph-bold ${pbPlaying ? 'ph-pause' : 'ph-play'}`} style={{ fontSize: 11 }} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setPbValue((v) => Math.min(29, v + 1))}
              className="w-6 h-6 rounded-none border border-border-primary text-font-secondary hover:text-primary-base hover:bg-muted"
            >
              <i className="ph-bold ph-skip-forward" style={{ fontSize: 11 }} />
            </Button>
          </div>
          <span className="text-body-sm text-font-secondary">Today</span>
        </div>
      </div>
    </aside>
  )
}
