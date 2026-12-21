import { useState } from 'react'
import PerfectScrollbar from 'react-perfect-scrollbar'
import { useAgriMapStore } from '@/features/precision-agriculture/stores/useAgriMapStore'
import { useAgricultureStore } from '@/stores/useAgricultureStore'
import { Button } from '@/components/ui/button'
import type { AgriMapStyle } from '@/features/precision-agriculture/stores/useAgriMapStore'
import type { MachineStatus } from '@/types/precision-agriculture'

const STATUS_LABEL: Record<MachineStatus, string> = {
  active: 'Aktif',
  idle: 'Standby',
  charging: 'Charging',
}

const STATUS_COLOR: Record<MachineStatus, string> = {
  active: 'text-success-base',
  idle: 'text-warning-base',
  charging: 'text-info-base',
}

type SidebarTab = 'zones' | 'machinery' | 'vra' | 'drone'

const MAP_STYLE_OPTIONS: { key: AgriMapStyle; label: string }[] = [
  { key: 'satellite-streets', label: 'Satellite + Jalan' },
  { key: 'satellite', label: 'Satellite Murni' },
  { key: 'dark', label: 'Dark' },
  { key: 'outdoors', label: 'Outdoor' },
]

export function AgriSidebar() {
  const { sidebarOpen, toggleSidebar, activeStyle, setActiveStyle, setZoomTarget } = useAgriMapStore()
  const { zones, machines, selectedZoneId, selectZone } = useAgricultureStore()
  const [activeTab, setActiveTab] = useState<SidebarTab>('zones')
  const [cropFilter, setCropFilter] = useState<string>('')

  const cropTypes = Array.from(new Set(zones.map((z) => z.cropType)))
  const filteredZones = cropFilter ? zones.filter((z) => z.cropType === cropFilter) : zones

  if (!sidebarOpen) {
    return (
      <Button
        onClick={toggleSidebar}
        variant="ghost"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-6 h-16 bg-card border border-border-primary border-r-0 text-font-secondary hover:text-font-primary rounded-none p-0"
        title="Buka Farm Manager"
      >
        <i className="ph ph-caret-left text-sm" />
      </Button>
    )
  }

  return (
    <div className="relative flex flex-col w-72 bg-background-secondary border-l border-border-primary h-full overflow-hidden flex-shrink-0">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-primary flex-shrink-0">
        <div className="flex items-center gap-2">
          <i className="ph-fill ph-tractor text-sm text-primary-base" />
          <span className="text-h6 font-semibold text-font-primary">Farm Manager</span>
        </div>
        <Button
          onClick={toggleSidebar}
          variant="ghost"
          size="icon"
          className="w-6 h-6 text-font-secondary hover:text-font-primary"
        >
          <i className="ph ph-caret-right text-sm" />
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-primary flex-shrink-0">
        {([['zones', 'plant', 'Zona'], ['machinery', 'tractor', 'Mesin'], ['vra', 'sliders', 'VRA'], ['drone', 'drone', 'Drone']] as [SidebarTab, string, string][]).map(([tab, icon, label]) => (
          <Button
            key={tab}
            onClick={() => setActiveTab(tab)}
            variant="ghost"
            className={`flex-1 flex items-center justify-center gap-1 py-2.5 text-label-sm font-medium transition-colors border-b-2 rounded-none h-auto ${
              activeTab === tab
                ? 'border-primary-base text-primary-base'
                : 'border-transparent text-font-secondary hover:text-font-primary'
            }`}
          >
            <i className={`ph ph-${icon} text-xs`} />
            <span>{label}</span>
          </Button>
        ))}
      </div>

      {/* Tab content */}
      <div className="flex-1 min-h-0 overflow-hidden">
      <PerfectScrollbar style={{ height: '100%' }}>
        {/* ZONE & CROP SELECTOR */}
        {activeTab === 'zones' && (
          <div className="flex flex-col">
            <div className="px-3 py-2 border-b border-border-primary">
              <select
                value={cropFilter}
                onChange={(e) => setCropFilter(e.target.value)}
                className="w-full bg-background-primary border border-border-primary text-label-sm text-font-primary px-2 py-1.5 rounded-none focus:outline-none focus:border-primary-base"
              >
                <option value="">Semua Komoditas</option>
                {cropTypes.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {filteredZones.map((zone) => {
              const ndviColor =
                zone.ndviLevel === 'healthy'
                  ? '#22c55e'
                  : zone.ndviLevel === 'mild-stress'
                  ? '#eab308'
                  : '#ef4444'

              return (
                <Button
                  key={zone.id}
                  onClick={() => {
                    selectZone(zone.id === selectedZoneId ? null : zone.id)
                    const baseCoord: [number, number] = [
                      107.612 + (['Z01','Z02','Z03','Z04'].indexOf(zone.id)) * 0.007 + 0.003,
                      -6.900 - (['Z01','Z02','Z03','Z04'].indexOf(zone.id)) * 0.008 - 0.003,
                    ]
                    setZoomTarget({ lngLat: baseCoord, zoom: 14.5 })
                  }}
                  variant="ghost"
                  className={`w-full flex flex-col gap-1.5 px-4 py-3 border-b border-border-primary text-left transition-colors h-auto rounded-none items-start ${
                    selectedZoneId === zone.id ? 'bg-background-primary' : 'hover:bg-background-primary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 flex-shrink-0" style={{ background: ndviColor }} />
                      <span className="text-label-md font-semibold text-font-primary">{zone.name}</span>
                    </div>
                    <span className="text-label-sm text-font-secondary">{zone.areaHa} ha</span>
                  </div>
                  <div className="flex items-center justify-between w-full">
                    <span className="text-label-sm text-font-secondary">{zone.cropType}</span>
                    <span className="text-label-sm font-semibold" style={{ color: ndviColor }}>
                      NDVI {zone.ndviScore.toFixed(2)}
                    </span>
                  </div>
                  <div className="w-full h-1 bg-background-primary overflow-hidden">
                    <div
                      className="h-full transition-all"
                      style={{ width: `${zone.ndviScore * 100}%`, background: ndviColor }}
                    />
                  </div>
                  <div className="flex items-center justify-between w-full">
                    <span className="text-label-sm text-font-secondary">
                      Panen: ~{zone.yieldEstimateKgHa.toLocaleString()} kg/ha
                    </span>
                    <span className="text-label-sm text-info-base">
                      💧 {zone.waterStressPct}%
                    </span>
                  </div>
                </Button>
              )
            })}
          </div>
        )}

        {/* MACHINERY */}
        {activeTab === 'machinery' && (
          <div className="flex flex-col">
            {machines.map((m) => (
              <Button
                key={m.id}
                onClick={() => setZoomTarget({ lngLat: m.lngLat, zoom: 15 })}
                variant="ghost"
                className="w-full flex flex-col gap-2 px-4 py-3 border-b border-border-primary text-left hover:bg-background-primary transition-colors h-auto rounded-none items-start"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                    <i className={`ph-fill ph-${m.type === 'tractor' ? 'tractor' : 'drone'} text-sm text-primary-base`} />
                    <span className="text-label-md font-semibold text-font-primary">{m.name}</span>
                  </div>
                  <span className={`text-label-sm font-semibold ${STATUS_COLOR[m.status]}`}>
                    {STATUS_LABEL[m.status]}
                  </span>
                </div>
                <div className="flex items-center gap-4 w-full">
                  <div className="flex flex-col gap-0.5 flex-1">
                    <span className="text-label-sm text-font-secondary">Baterai</span>
                    <div className="w-full h-1 bg-background-primary">
                      <div
                        className="h-full"
                        style={{
                          width: `${m.batteryPct}%`,
                          background: m.batteryPct > 50 ? '#22c55e' : m.batteryPct > 20 ? '#eab308' : '#ef4444',
                        }}
                      />
                    </div>
                    <span className="text-label-sm text-font-primary font-semibold">{m.batteryPct}%</span>
                  </div>
                  <div className="flex flex-col gap-0.5 flex-1">
                    <span className="text-label-sm text-font-secondary">Tangki</span>
                    <div className="w-full h-1 bg-background-primary">
                      <div
                        className="h-full bg-info-base"
                        style={{ width: `${m.tankPct}%` }}
                      />
                    </div>
                    <span className="text-label-sm text-font-primary font-semibold">{m.tankPct}%</span>
                  </div>
                </div>
                {m.status === 'active' && (
                  <div className="flex items-center gap-1 text-label-sm text-font-secondary">
                    <i className="ph ph-gauge text-xs" />
                    <span>{m.speed} km/h · Zona {m.zone}</span>
                  </div>
                )}
              </Button>
            ))}
          </div>
        )}

        {/* VRA PLANNER */}
        {activeTab === 'vra' && (
          <div className="flex flex-col gap-4 px-4 py-4">
            <div className="text-label-sm text-font-secondary">
              Variable Rate Application — atur rekomendasi pemupukan dan penyemprotan dosis variabel per zona.
            </div>

            {zones.map((zone) => (
              <div key={zone.id} className="border border-border-primary">
                <div className="flex items-center justify-between px-3 py-2 border-b border-border-primary">
                  <span className="text-label-md font-semibold text-font-primary">{zone.name}</span>
                  <span className="text-label-sm text-font-secondary">{zone.cropType}</span>
                </div>
                <div className="px-3 py-2 flex flex-col gap-2">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-label-sm text-font-secondary">Pupuk N (kg/ha)</span>
                      <span className="text-label-sm font-semibold text-font-primary">
                        {zone.ndviLevel === 'drought' ? 45 : zone.ndviLevel === 'mild-stress' ? 30 : 15}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-label-sm text-font-secondary">Volume Semprot (L/ha)</span>
                      <span className="text-label-sm font-semibold text-font-primary">
                        {zone.waterStressPct > 50 ? 220 : zone.waterStressPct > 25 ? 150 : 80}
                      </span>
                    </div>
                  </div>
                  <Button className="w-full rounded-none text-label-sm font-semibold h-auto py-1.5">
                    Kirim ke Mesin
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* DRONE MISSION */}
        {activeTab === 'drone' && (
          <div className="flex flex-col">
            {machines
              .filter((m) => m.type === 'sprayer-drone')
              .map((drone) => (
                <div key={drone.id} className="px-4 py-3 border-b border-border-primary flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <i className="ph-fill ph-drone text-sm text-primary-base" />
                      <span className="text-label-md font-semibold text-font-primary">{drone.name}</span>
                    </div>
                    <span className={`text-label-sm font-semibold ${STATUS_COLOR[drone.status]}`}>
                      {STATUS_LABEL[drone.status]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-label-sm text-font-secondary">Baterai</span>
                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 h-1.5 bg-background-primary">
                          <div
                            className="h-full transition-all"
                            style={{
                              width: `${drone.batteryPct}%`,
                              background: drone.batteryPct > 50 ? '#22c55e' : drone.batteryPct > 20 ? '#eab308' : '#ef4444',
                            }}
                          />
                        </div>
                        <span className="text-label-sm font-semibold text-font-primary w-8">{drone.batteryPct}%</span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-label-sm text-font-secondary">Cairan</span>
                      <div className="flex items-center gap-1.5">
                        <div className="flex-1 h-1.5 bg-background-primary">
                          <div
                            className="h-full bg-info-base transition-all"
                            style={{ width: `${drone.tankPct}%` }}
                          />
                        </div>
                        <span className="text-label-sm font-semibold text-font-primary w-8">{drone.tankPct}%</span>
                      </div>
                    </div>
                  </div>

                  {drone.routePath.length >= 2 && (
                    <div className="flex flex-col gap-1">
                      <span className="text-label-sm text-font-secondary">Riwayat Rute</span>
                      <PerfectScrollbar className="bg-background-primary px-2 py-1.5 flex flex-col gap-0.5 max-h-24">
                        {drone.routePath.map((pt, i) => (
                          <div key={i} className="flex items-center gap-2 text-label-sm text-font-secondary">
                            <i className="ph ph-map-pin text-xs text-primary-base" />
                            <span>{pt[1].toFixed(4)}°S, {pt[0].toFixed(4)}°E</span>
                          </div>
                        ))}
                      </PerfectScrollbar>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <Button className="flex-1 rounded-none text-label-sm font-semibold h-auto py-1.5">
                      Misi Baru
                    </Button>
                    <Button
                      onClick={() => setZoomTarget({ lngLat: drone.lngLat, zoom: 15 })}
                      variant="outline"
                      className="flex-1 rounded-none text-label-sm text-font-primary h-auto py-1.5"
                    >
                      Lacak
                    </Button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </PerfectScrollbar>
      </div>

      {/* Map Style Switcher */}
      <div className="border-t border-border-primary px-3 py-2 flex-shrink-0">
        <div className="text-label-sm text-font-secondary mb-1.5">Gaya Peta</div>
        <div className="grid grid-cols-2 gap-1">
          {MAP_STYLE_OPTIONS.map(({ key, label }) => (
            <Button
              key={key}
              onClick={() => setActiveStyle(key)}
              variant="ghost"
              className={`py-1.5 text-label-sm font-medium transition-colors rounded-none h-auto ${
                activeStyle === key
                  ? 'bg-primary text-font-on-accent hover:bg-primary-bold'
                  : 'bg-background-primary border border-border-primary text-font-secondary hover:text-font-primary'
              }`}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
