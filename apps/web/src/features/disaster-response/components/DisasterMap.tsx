import { useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import mapboxgl from 'mapbox-gl'
import { MapboxWrapper } from '@/components/wrappers/MapboxWrapper'
import type { MapboxWrapperRef } from '@/components/wrappers/MapboxWrapper'
import { MAP_STYLE_OPTIONS } from '@/config/map/map-styles.config'
import { MARKER_STYLES } from '@/config/map/marker-styles.config'
import {
  DISASTER_LAYERS,
  useDisasterMapStore,
  useDisasterLayerStore,
  useIncidentStore,
  useDisasterMapThemeSync,
} from '@/features/disaster'

export function DisasterMap() {
  const mapRef = useRef<MapboxWrapperRef>(null)
  const incidentMarkersRef = useRef<mapboxgl.Marker[]>([])
  const resourceMarkersRef = useRef<mapboxgl.Marker[]>([])

  const { activeStyle, setHoveredFeature, openModal, zoomTarget, setZoomTarget } = useDisasterMapStore()
  const layers = useDisasterLayerStore((s) => s.layers)
  const layerOpacity = useDisasterLayerStore((s) => s.layerOpacity)

  const incidents = useIncidentStore((s) => s.incidents)
  const resources = useIncidentStore((s) => s.resources)
  const selectedId = useIncidentStore((s) => s.selectedId)
  const select = useIncidentStore((s) => s.select)

  useDisasterMapThemeSync()

  // ── Layer visibility ──────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map?.isStyleLoaded()) return
    DISASTER_LAYERS.forEach(({ mapLayerId, id }) => {
      if (map.getLayer(mapLayerId)) {
        const visible = layers[id] !== false
        map.setLayoutProperty(mapLayerId, 'visibility', visible ? 'visible' : 'none')
        if (visible && layerOpacity[id] !== undefined) {
          const paint = mapLayerId.includes('fill') ? 'fill-opacity'
            : mapLayerId.includes('line') ? 'line-opacity'
            : 'circle-opacity'
          map.setPaintProperty(mapLayerId, paint, layerOpacity[id])
        }
      }
    })
  }, [layers, layerOpacity])

  // ── Map style change ──────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return
    map.setStyle(MAP_STYLE_OPTIONS[activeStyle])
  }, [activeStyle])

  // ── Zoom to target ────────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map || !zoomTarget) return
    map.flyTo({ center: zoomTarget.lngLat, zoom: zoomTarget.zoom ?? 14, duration: 1200 })
    setZoomTarget(null)
  }, [zoomTarget])

  // ── Zoom to selected ──────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    const found =
      incidents.find((i) => i.id === selectedId) ||
      resources.find((r) => r.id === selectedId)
    if (!map || !found) return
    map.flyTo({ center: found.lngLat, zoom: 15, duration: 1200 })
  }, [selectedId, incidents, resources])

  // ── Incident markers ──────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return
    incidentMarkersRef.current.forEach((m) => m.remove())
    incidentMarkersRef.current = []

    incidents.forEach((inc) => {
      const style = MARKER_STYLES[inc.status]
      const el = document.createElement('div')
      el.className = `map-marker map-marker--${inc.status}`
      el.style.color = style.color
      el.style.width = style.size
      el.style.height = style.size
      el.style.display = 'flex'
      el.style.alignItems = 'center'
      el.style.justifyContent = 'center'
      el.style.cursor = 'pointer'
      el.innerHTML = `<i class="ph-fill ph-${inc.iconName}" style="font-size:${style.size};color:${style.color};${style.pulse ? 'filter:drop-shadow(0 0 6px currentColor)' : ''}"></i>`

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(inc.lngLat)
        .addTo(map)

      el.addEventListener('mouseenter', () =>
        setHoveredFeature({ type: 'marker', id: inc.id, lngLat: inc.lngLat, data: inc.data ?? {} })
      )
      el.addEventListener('mouseleave', () => setHoveredFeature(null))
      el.addEventListener('click', () => {
        if (inc.click?.enabled) {
          openModal({ type: 'marker', id: inc.id, data: inc.data ?? {}, lngLat: inc.lngLat })
        } else {
          select(inc.id)
        }
      })

      incidentMarkersRef.current.push(marker)
    })

    return () => { incidentMarkersRef.current.forEach((m) => m.remove()) }
  }, [incidents])

  // ── Resource markers ──────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return
    resourceMarkersRef.current.forEach((m) => m.remove())
    resourceMarkersRef.current = []

    resources.forEach((res) => {
      const style = MARKER_STYLES[res.status]
      const el = document.createElement('div')
      el.className = `map-marker map-marker--${res.status}`
      el.style.cursor = 'pointer'
      el.style.display = 'flex'
      el.style.flexDirection = 'column'
      el.style.alignItems = 'center'
      el.innerHTML = `
        <div style="width:32px;height:32px;border-radius:50%;background:${style.color}22;border:2px solid ${style.color};display:flex;align-items:center;justify-content:center;">
          <i class="ph-fill ph-${res.iconName}" style="font-size:16px;color:${style.color}"></i>
        </div>
        <div style="font-size:9px;color:${style.color};font-weight:600;white-space:nowrap;margin-top:2px;text-shadow:0 1px 2px rgba(0,0,0,0.8)">${res.name}</div>
      `

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat(res.lngLat)
        .addTo(map)

      el.addEventListener('mouseenter', () =>
        setHoveredFeature({ type: 'marker', id: res.id, lngLat: res.lngLat, data: { ...res.data, name: res.name, type: res.type } })
      )
      el.addEventListener('mouseleave', () => setHoveredFeature(null))
      el.addEventListener('click', () => {
        openModal({ type: 'marker', id: res.id, data: { ...res.data, name: res.name, type: res.type }, lngLat: res.lngLat })
      })

      resourceMarkersRef.current.push(marker)
    })

    return () => { resourceMarkersRef.current.forEach((m) => m.remove()) }
  }, [resources])

  // ── Register GeoJSON layers on map load ───────────────────────────────────
  function handleMapLoad(map: mapboxgl.Map) {
    DISASTER_LAYERS.forEach((layer) => {
      if (!map.getSource(layer.mapLayerId)) {
        map.addSource(layer.mapLayerId, {
          type: 'geojson',
          data: { type: 'FeatureCollection', features: [] },
        })
      }
      if (!map.getLayer(layer.mapLayerId)) {
        map.addLayer({
          id: layer.mapLayerId,
          type: layer.layerType,
          source: layer.mapLayerId,
          paint: (layer.paint ?? {}) as mapboxgl.AnyPaint,
          layout: (layer.layout ?? {}) as mapboxgl.AnyLayout,
        })
      }

      if (layer.hover?.enabled) {
        map.on('mousemove', layer.mapLayerId, (e) => {
          if (!e.features?.length) return
          const feat = e.features[0]
          const data = layer.hover!.popupFields
            ? Object.fromEntries(layer.hover!.popupFields.map((f) => [f, feat.properties?.[f]]))
            : feat.properties ?? {}
          setHoveredFeature({ type: 'layer', id: layer.id, lngLat: [e.lngLat.lng, e.lngLat.lat], data })
          map.getCanvas().style.cursor = 'pointer'
        })
        map.on('mouseleave', layer.mapLayerId, () => {
          setHoveredFeature(null)
          map.getCanvas().style.cursor = ''
        })
      }

      if (layer.click?.enabled) {
        map.on('click', layer.mapLayerId, (e) => {
          if (!e.features?.length) return
          openModal({
            type: 'layer',
            id: layer.id,
            layerId: layer.mapLayerId,
            data: e.features[0].properties ?? {},
            lngLat: [e.lngLat.lng, e.lngLat.lat],
          })
        })
      }
    })

    // Seed sample GeoJSON for visual demo
    seedDemoData(map)
  }

  function seedDemoData(map: mapboxgl.Map) {
    // Danger zone critical — flood area
    if (map.getSource('layer-danger-critical')) {
      (map.getSource('layer-danger-critical') as mapboxgl.GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: [{
          type: 'Feature',
          properties: { name: 'Zona Banjir Kritis', type: 'Banjir', affected_pop: 4500 },
          geometry: { type: 'Polygon', coordinates: [[[106.815, -6.195], [106.828, -6.195], [106.828, -6.208], [106.815, -6.208], [106.815, -6.195]]] },
        }],
      })
    }

    // Danger zone alert
    if (map.getSource('layer-danger-alert')) {
      (map.getSource('layer-danger-alert') as mapboxgl.GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: [{
          type: 'Feature',
          properties: { name: 'Zona Waspada', type: 'Banjir', affected_pop: 2100 },
          geometry: { type: 'Polygon', coordinates: [[[106.830, -6.175], [106.850, -6.175], [106.850, -6.192], [106.830, -6.192], [106.830, -6.175]]] },
        }],
      })
    }

    // Evacuation routes
    if (map.getSource('layer-evac-route')) {
      (map.getSource('layer-evac-route') as mapboxgl.GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: [
          { type: 'Feature', properties: { name: 'Jalur A — Jl. Gatot Subroto', distance_km: 4.2, status: 'Aktif' }, geometry: { type: 'LineString', coordinates: [[106.820, -6.205], [106.833, -6.198], [106.845, -6.190], [106.858, -6.182]] } },
          { type: 'Feature', properties: { name: 'Jalur B — Tol Dalam Kota', distance_km: 6.8, status: 'Aktif' }, geometry: { type: 'LineString', coordinates: [[106.815, -6.200], [106.810, -6.190], [106.808, -6.178], [106.810, -6.165]] } },
        ],
      })
    }

    // Blocked route
    if (map.getSource('layer-evac-blocked')) {
      (map.getSource('layer-evac-blocked') as mapboxgl.GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: [{ type: 'Feature', properties: { name: 'Jl. Mangga Besar (Tergenang)', status: 'Terblokir' }, geometry: { type: 'LineString', coordinates: [[106.822, -6.195], [106.828, -6.188]] } }],
      })
    }

    // Shelters
    if (map.getSource('layer-shelter')) {
      (map.getSource('layer-shelter') as mapboxgl.GeoJSONSource).setData({
        type: 'FeatureCollection',
        features: [
          { type: 'Feature', properties: { name: 'GOR Kemayoran', capacity: 2000, occupied: 1847 }, geometry: { type: 'Point', coordinates: [106.845, -6.165] } },
          { type: 'Feature', properties: { name: 'SMAN 7 Jakarta', capacity: 800, occupied: 800 }, geometry: { type: 'Point', coordinates: [106.820, -6.182] } },
          { type: 'Feature', properties: { name: 'Masjid Raya Grogol', capacity: 500, occupied: 312 }, geometry: { type: 'Point', coordinates: [106.793, -6.171] } },
          { type: 'Feature', properties: { name: 'GOR Serbaguna RW 05', capacity: 300, occupied: 88 }, geometry: { type: 'Point', coordinates: [106.832, -6.208] } },
        ],
      })
    }
  }

  return (
    <div className="relative w-full h-full min-h-0 flex-1">
      <MapboxWrapper
        ref={mapRef}
        mapStyle={activeStyle}
        mode={activeStyle === 'dark' ? 'dark' : 'light'}
        height="100%"
        width="100%"
        center={[106.825, -6.19]}
        zoom={12.5}
        pitch={20}
        onLoad={handleMapLoad}
      />
      <HoverPopupOverlay />
    </div>
  )
}

function HoverPopupOverlay() {
  const hovered = useDisasterMapStore((s) => s.hoveredFeature)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hovered || !ref.current) return
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return
      ref.current.style.left = `${e.clientX + 14}px`
      ref.current.style.top = `${e.clientY + 14}px`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [hovered])

  if (!hovered) return null

  const entries = Object.entries(hovered.data).filter(([, v]) => v != null && v !== '')

  return (
    <div
      ref={ref}
      className="fixed z-[1000] pointer-events-none rounded border border-border-primary bg-background-primary backdrop-blur-sm px-3 py-2 shadow-lg"
    >
      {entries.map(([k, v]) => (
        <div key={k} className="flex gap-3 text-label-sm">
          <span className="text-font-secondary capitalize">{k.replace(/_/g, ' ')}</span>
          <span className="text-font-primary font-medium">{String(v)}</span>
        </div>
      ))}
    </div>
  )
}
