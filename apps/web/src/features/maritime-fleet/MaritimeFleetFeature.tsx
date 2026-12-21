import { useEffect, useRef } from 'react'
import styled from 'styled-components'
import mapboxgl from 'mapbox-gl'
import { Button } from '@/components/ui/button'
import { useThemeStore } from '@/stores/useThemeStore'
import { useMaritimeFleetStore } from './stores/useMaritimeFleetStore'
import { VoyageControllerSidebar } from './parts/VoyageControllerSidebar'
import { AnalyticsDrawer } from './parts/AnalyticsDrawer'
import {
  LayerControlPanel,
  FleetStatusWidget,
  PortCongestionWidget,
  CiiRatingWidget,
  AnomalyDetectionWidget,
  MapLegend,
} from './parts/MapOverlayWidgets'
import type { TVessel } from '@/types/maritime-fleet'

mapboxgl.accessToken = process.env.REACT_MAPBOX_TOKEN ?? ''

const MapArea = styled.div`
  flex: 1;
  position: relative;
  min-width: 0;
  overflow: hidden;

  .mapboxgl-map,
  .mapboxgl-canvas-container,
  .mapboxgl-canvas {
    width: 100% !important;
    height: 100% !important;
  }
`

function getVesselColor(vessel: TVessel): string {
  if (vessel.status === 'critical') return '#ef4444'
  const map: Record<string, string> = {
    container: '#3b82f6',
    tanker: '#10b981',
    bulk: '#f59e0b',
    chemical: '#8b5cf6',
  }
  return map[vessel.type] ?? '#6b7280'
}

const LAYER_MAP: Record<string, string[]> = {
  weather:     ['storm-fill', 'storm-border', 'swell-fill'],
  routes:      ['route-line'],
  chokepoints: ['chokepoints-text'],
  geofence:    ['geofence-fill', 'geofence-border'],
}

function addMapContent(map: mapboxgl.Map) {
  // Storm zones
  map.addSource('storms', { type: 'geojson', data: { type: 'FeatureCollection', features: [
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[88,15],[100,15],[106,8],[101,2],[90,5],[85,10],[88,15]]] }, properties: { sev: 'critical' } },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[35,48],[46,48],[50,56],[38,60],[28,55],[35,48]]] }, properties: { sev: 'moderate' } },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-31,5],[-20,5],[-14,16],[-26,18],[-36,12],[-31,5]]] }, properties: { sev: 'moderate' } },
  ]} as GeoJSON.FeatureCollection })
  map.addLayer({ id: 'storm-fill', type: 'fill', source: 'storms', paint: {
    'fill-color': ['case', ['==',['get','sev'],'critical'], 'rgba(255,100,51,0.22)', 'rgba(255,184,31,0.16)'] as mapboxgl.Expression,
    'fill-opacity': 1,
  }})
  map.addLayer({ id: 'storm-border', type: 'line', source: 'storms', paint: {
    'line-color': ['case', ['==',['get','sev'],'critical'], 'rgba(255,100,51,0.75)', 'rgba(255,184,31,0.55)'] as mapboxgl.Expression,
    'line-width': 1.5, 'line-dasharray': [4, 3],
  }})

  // Swell zones
  map.addSource('swell', { type: 'geojson', data: { type: 'FeatureCollection', features: [
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-55,40],[-30,40],[-20,52],[-40,58],[-60,50],[-55,40]]] }, properties: {} },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[15,-30],[35,-30],[40,-45],[18,-50],[10,-42],[15,-30]]] }, properties: {} },
  ]} as GeoJSON.FeatureCollection })
  map.addLayer({ id: 'swell-fill', type: 'fill', source: 'swell', paint: { 'fill-color': 'rgba(46,163,140,0.12)', 'fill-opacity': 1 } })

  // Shipping routes
  map.addSource('routes', { type: 'geojson', data: { type: 'FeatureCollection', features: [
    { type: 'Feature', geometry: { type: 'LineString', coordinates: [[103.8,1.2],[80,10],[60,15],[43.5,12.6],[32.5,30.7],[20,38],[4,51.9]] }, properties: { risk: 1 } },
    { type: 'Feature', geometry: { type: 'LineString', coordinates: [[56.4,26.5],[70,20],[80,15],[103.8,1.2],[120,20],[135,35]] }, properties: { risk: 0 } },
    { type: 'Feature', geometry: { type: 'LineString', coordinates: [[-43.2,-23],[-10,-15],[18,-34],[60,-15],[80,-5],[100,5],[103.8,1.2]] }, properties: { risk: 0 } },
    { type: 'Feature', geometry: { type: 'LineString', coordinates: [[-95,29.5],[-70,35],[-45,42],[-20,48],[4,51.9]] }, properties: { risk: 0 } },
    { type: 'Feature', geometry: { type: 'LineString', coordinates: [[135,35],[150,25],[160,5],[170,-10],[175,-35]] }, properties: { risk: 0 } },
  ]} as GeoJSON.FeatureCollection })
  map.addLayer({ id: 'route-line', type: 'line', source: 'routes', paint: {
    'line-color': ['case', ['==',['get','risk'],1], 'rgba(255,100,51,0.7)', 'rgba(96,200,240,0.3)'] as mapboxgl.Expression,
    'line-width': ['case', ['==',['get','risk'],1], 2, 1] as mapboxgl.Expression,
  }})

  // Geofence zones
  map.addSource('geofences', { type: 'geojson', data: { type: 'FeatureCollection', features: [
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[103.5,0.9],[104.1,0.9],[104.1,1.5],[103.5,1.5],[103.5,0.9]]] }, properties: {} },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[32.2,30.3],[32.8,30.3],[32.8,31.0],[32.2,31.0],[32.2,30.3]]] }, properties: {} },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[-80.1,8.6],[-79.6,8.6],[-79.6,9.4],[-80.1,9.4],[-80.1,8.6]]] }, properties: {} },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[56.2,26.3],[56.7,26.3],[56.7,26.9],[56.2,26.9],[56.2,26.3]]] }, properties: {} },
    { type: 'Feature', geometry: { type: 'Polygon', coordinates: [[[43.1,12.1],[43.7,12.1],[43.7,12.8],[43.1,12.8],[43.1,12.1]]] }, properties: {} },
  ]} as GeoJSON.FeatureCollection })
  map.addLayer({ id: 'geofence-fill', type: 'fill', source: 'geofences', paint: { 'fill-color': 'rgba(96,200,240,0.1)', 'fill-opacity': 1 } })
  map.addLayer({ id: 'geofence-border', type: 'line', source: 'geofences', paint: { 'line-color': 'rgba(96,200,240,0.5)', 'line-width': 1.5, 'line-dasharray': [2, 2] } })

  // Chokepoint labels
  map.addSource('cklabels', { type: 'geojson', data: { type: 'FeatureCollection', features: [
    { type: 'Feature', geometry: { type: 'Point', coordinates: [103.8, 1.8] }, properties: { n: 'MALACCA STRAIT' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [32.5, 31.2] }, properties: { n: 'SUEZ CANAL' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [-79.9, 9.5] }, properties: { n: 'PANAMA CANAL' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [56.5, 27.2] }, properties: { n: 'HORMUZ STRAIT' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [43.4, 13.1] }, properties: { n: 'BAB-EL-MANDEB' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [1.5, 51.5] }, properties: { n: 'DOVER STRAIT' } },
    { type: 'Feature', geometry: { type: 'Point', coordinates: [18.5, -34.5] }, properties: { n: 'CAPE OF GOOD HOPE' } },
  ]} as GeoJSON.FeatureCollection })
  map.addLayer({ id: 'chokepoints-text', type: 'symbol', source: 'cklabels',
    layout: { 'text-field': ['get', 'n'] as mapboxgl.Expression, 'text-size': 9, 'text-anchor': 'bottom', 'text-offset': [0, -0.4] },
    paint: { 'text-color': 'rgba(255,184,31,0.9)', 'text-halo-color': 'rgba(6,8,12,0.85)', 'text-halo-width': 1.5 },
  })
}

function resolveEffectiveTheme(theme: 'dark' | 'light' | 'system'): 'dark' | 'light' {
  if (theme === 'system') {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  }
  return theme
}

function getMapStyle(effectiveTheme: 'dark' | 'light'): string {
  return effectiveTheme === 'dark'
    ? 'mapbox://styles/mapbox/dark-v11'
    : 'mapbox://styles/mapbox/streets-v12'
}

export function MaritimeFleetFeature() {
  const { data, loading, error, sidebarOpen, activeVesselFilter, activeLayers, focusedVessel, toggleSidebar, fetch } = useMaritimeFleetStore()
  const storeTheme = useThemeStore((s) => s.theme)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<{ el: HTMLElement; type: string; marker: mapboxgl.Marker }[]>([])

  useEffect(() => {
    fetch()
  }, [fetch])

  // init map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    const initialStyle = getMapStyle(resolveEffectiveTheme(storeTheme))

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: initialStyle,
      center: [20, 15],
      zoom: 2.2,
      attributionControl: false,
    })

    map.addControl(new mapboxgl.AttributionControl({ compact: true }), 'bottom-right')
    map.addControl(new mapboxgl.NavigationControl(), 'top-right')
    map.on('style.load', () => addMapContent(map))

    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // sync map style when theme changes (skip on first render — init effect handles it)
  const appliedStyleRef = useRef<string>(getMapStyle(resolveEffectiveTheme(storeTheme)))
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const newStyle = getMapStyle(resolveEffectiveTheme(storeTheme))
    if (appliedStyleRef.current === newStyle) return
    appliedStyleRef.current = newStyle

    markersRef.current.forEach(({ marker }) => marker.remove())
    markersRef.current = []

    map.once('style.load', () => addMapContent(map))
    map.setStyle(newStyle)
  }, [storeTheme])

  // render vessel markers after data + map ready
  useEffect(() => {
    const map = mapRef.current
    if (!map || !data) return

    const addMarkers = () => {
      markersRef.current.forEach(({ marker }) => marker.remove())
      markersRef.current = []

      data.vessels.forEach((vessel) => {
        const el = document.createElement('div')
        el.style.cssText = `
          position:relative;display:flex;align-items:center;justify-content:center;
          width:16px;height:16px;cursor:pointer;
        `
        const dot = document.createElement('div')
        dot.style.cssText = `
          width:10px;height:10px;border-radius:50%;
          background:${getVesselColor(vessel)};
          border:1px solid rgba(255,255,255,0.4);
          position:relative;z-index:1;
        `
        el.appendChild(dot)

        const popup = new mapboxgl.Popup({ offset: 14, closeButton: false })
          .setHTML(`
            <div style="font-family:Montserrat,sans-serif;font-size:12px;min-width:180px;">
              <p style="font-weight:700;margin:0 0 4px 0;">${vessel.name}</p>
              <p style="margin:0 0 2px 0;opacity:0.7;">IMO ${vessel.imo} · ${vessel.type}</p>
              <p style="margin:0 0 2px 0;">${vessel.route}</p>
              <p style="margin:0;opacity:0.7;">ETA ${vessel.eta}</p>
            </div>
          `)

        const marker = new mapboxgl.Marker({ element: el })
          .setLngLat(vessel.lngLat)
          .setPopup(popup)
          .addTo(map)

        markersRef.current.push({ el, type: vessel.type, marker })
      })
    }

    if (map.loaded()) {
      addMarkers()
    } else {
      map.on('load', addMarkers)
    }

    return () => {
      map.off('load', addMarkers)
    }
  }, [data])

  // filter markers by vessel type
  useEffect(() => {
    markersRef.current.forEach(({ el, type }) => {
      el.style.display = activeVesselFilter === 'all' || activeVesselFilter === type ? '' : 'none'
    })
  }, [activeVesselFilter])

  // fly to focused vessel
  useEffect(() => {
    if (!focusedVessel || !data || !mapRef.current) return
    const v = data.vessels.find((x) => x.name === focusedVessel)
    if (v) mapRef.current.flyTo({ center: v.lngLat, zoom: 6, duration: 1100 })
  }, [focusedVessel, data])

  // resize map when sidebar animates open/close
  useEffect(() => {
    const t = setTimeout(() => mapRef.current?.resize(), 240)
    return () => clearTimeout(t)
  }, [sidebarOpen])

  // sync map layer visibility
  useEffect(() => {
    const map = mapRef.current
    if (!map || !map.isStyleLoaded()) return
    Object.entries(activeLayers).forEach(([layer, on]) => {
      const vis = on ? 'visible' : 'none'
      ;(LAYER_MAP[layer] ?? []).forEach((id) => {
        if (map.getLayer(id)) map.setLayoutProperty(id, 'visibility', vis)
      })
    })
  }, [activeLayers])

  return (
    <div className="w-full h-full flex overflow-hidden">
      {/* Voyage Controller Sidebar */}
      <VoyageControllerSidebar />

      {/* Map Area */}
      <MapArea>
        {/* Mapbox container — always mounted so map init effect is stable */}
        <div ref={mapContainerRef} className="absolute inset-0" />

        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-background-primary/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-font-secondary">
              <i className="ph ph-circle-notch animate-spin text-primary-base" style={{ fontSize: 20 }} />
              <span className="text-label-md">Loading fleet data…</span>
            </div>
          </div>
        )}

        {/* Error overlay */}
        {error && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-background-primary/80">
            <p className="text-error-base text-label-md">{error}</p>
          </div>
        )}

        {/* Toggle sidebar button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="absolute top-3 z-20 w-8 h-8 rounded-none border border-border-primary bg-background-secondary text-font-secondary hover:text-primary-base hover:bg-background-secondary"
          style={{ left: sidebarOpen ? 'auto' : 12, right: sidebarOpen ? 12 : 'auto' }}
          title="Toggle Voyage Controller"
        >
          <i className="ph-bold ph-sidebar-simple" style={{ fontSize: 14 }} />
        </Button>

        {/* TOP-LEFT: Layer controls */}
        <div className="absolute top-3 left-3 z-10">
          <LayerControlPanel />
        </div>

        {/* TOP-RIGHT: Fleet widgets */}
        <div className="absolute top-3 z-10 flex flex-col gap-2" style={{ right: 52 }}>
          <FleetStatusWidget />
          <PortCongestionWidget />
          <CiiRatingWidget />
        </div>

        {/* BOTTOM-LEFT: Anomaly detection */}
        <div className="absolute z-10" style={{ bottom: 64, left: 12 }}>
          <AnomalyDetectionWidget />
        </div>

        {/* BOTTOM-CENTER: Map legend — offset above AnalyticsDrawer handle (44px) */}
        <div className="absolute bottom-14 z-10" style={{ left: '50%', transform: 'translateX(-50%)' }}>
          <MapLegend />
        </div>

        {/* Analytics Drawer */}
        <AnalyticsDrawer />
      </MapArea>
    </div>
  )
}
