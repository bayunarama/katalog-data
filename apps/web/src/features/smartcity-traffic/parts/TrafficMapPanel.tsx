import { useRef, useCallback } from 'react'
import mapboxgl from 'mapbox-gl'
import { MapboxWrapper, type MapboxWrapperRef } from '@/components/wrappers/MapboxWrapper'
import { useDarkMode } from '@/hooks/use-dark-mode'
import { PredictiveCongestionChart } from '../charts/PredictiveCongestionChart'
import { VehicleVolumeTrendChart } from '../charts/VehicleVolumeTrendChart'

const INCIDENTS = [
  { lngLat: [106.81, -6.21] as [number, number], severity: 'critical', title: 'Traffic Accident', desc: 'Jl. Gatot Subroto KM 5.2' },
  { lngLat: [106.82, -6.19] as [number, number], severity: 'alert', title: 'Road Works', desc: 'Jl. HR Rasuna Said' },
  { lngLat: [106.86, -6.18] as [number, number], severity: 'alert', title: 'Power Outage', desc: 'Kemayoran District' },
  { lngLat: [106.8456, -6.2088] as [number, number], severity: 'info', title: 'CCTV Offline', desc: 'Bundaran HI' },
  { lngLat: [106.83, -6.24] as [number, number], severity: 'normal', title: 'Flood Resolved', desc: 'Jl. Casablanca' },
]

const SEVERITY_COLOR: Record<string, string> = {
  critical: 'var(--error-base)',
  alert: 'var(--warning-base)',
  normal: 'var(--success-base)',
  info: 'var(--info-base)',
}

const HEATMAP_DATA = {
  type: 'FeatureCollection' as const,
  features: [
    { type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: [106.8456, -6.2088] }, properties: { weight: 0.9 } },
    { type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: [106.82, -6.2] }, properties: { weight: 0.85 } },
    { type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: [106.83, -6.23] }, properties: { weight: 0.7 } },
    { type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: [106.86, -6.22] }, properties: { weight: 0.6 } },
    { type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: [106.81, -6.19] }, properties: { weight: 0.75 } },
  ],
}

export function TrafficMapPanel() {
  const dark = useDarkMode()
  const mapRef = useRef<MapboxWrapperRef>(null)

  const handleMapLoad = useCallback((map: mapboxgl.Map) => {
    // Add incident markers
    INCIDENTS.forEach((inc) => {
      const color = SEVERITY_COLOR[inc.severity] ?? 'var(--chart-1)'
      const wrapper = document.createElement('div')
      wrapper.style.cssText = `width:20px;height:20px;border-radius:50%;background:${color};cursor:pointer;border:2px solid rgba(255,255,255,0.3);`
      new mapboxgl.Marker(wrapper)
        .setLngLat(inc.lngLat)
        .setPopup(
          new mapboxgl.Popup({ offset: 20 }).setHTML(
            `<p style="margin:0 0 4px;font-size:13px;font-weight:600">${inc.title}</p><p style="margin:0;font-size:12px;opacity:.7">${inc.desc}</p>`
          )
        )
        .addTo(map)
    })

    // Heatmap layer
    map.addSource('traffic-heat', { type: 'geojson', data: HEATMAP_DATA })
    map.addLayer({
      id: 'traffic-heat-layer',
      type: 'heatmap',
      source: 'traffic-heat',
      paint: {
        'heatmap-weight': ['interpolate', ['linear'], ['get', 'weight'], 0, 0, 1, 1],
        'heatmap-intensity': ['interpolate', ['linear'], ['zoom'], 0, 1, 15, 3],
        'heatmap-color': [
          'interpolate', ['linear'], ['heatmap-density'],
          0, 'rgba(46,163,140,0)',
          0.3, 'rgba(46,163,140,0.6)',
          0.5, 'rgba(245,197,24,0.7)',
          0.8, 'rgba(255,100,51,0.8)',
          1, 'rgba(190,35,35,0.9)',
        ],
        'heatmap-radius': ['interpolate', ['linear'], ['zoom'], 0, 2, 15, 40],
        'heatmap-opacity': 0.7,
      },
    })
  }, [])

  return (
    <div className="flex-1 flex flex-col border-r border-border-primary min-w-0">
      {/* Map header */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-border-primary bg-card shrink-0">
        <div className="flex items-center gap-2">
          <i className="ph ph-map-pin text-body-md text-primary-base" />
          <span className="text-body-md font-semibold text-font-primary">Urban Intelligence Map</span>
        </div>
        <div className="flex items-center gap-3 text-label-sm text-font-secondary">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-success-base" /> Free flow
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-warning-base" /> Slow
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-error-base" /> Congested
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary-base" /> Incident
          </span>
        </div>
      </div>

      {/* Map */}
      <div className="relative flex-1 min-h-0 overflow-hidden">
        <MapboxWrapper
          ref={mapRef}
          mode={dark ? 'dark' : 'light'}
          mapStyle={dark ? 'dark' : 'light'}
          center={[106.8456, -6.2088]}
          zoom={11.5}
          height="100%"
          className="absolute inset-0 w-full h-full"
          onLoad={handleMapLoad}
        />
      </div>
    </div>
  )
}
