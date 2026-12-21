import { useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import mapboxgl from 'mapbox-gl'
import { MapboxWrapper } from '@/components/wrappers/MapboxWrapper'
import type { MapboxWrapperRef } from '@/components/wrappers/MapboxWrapper'
import { useAgriMapStore } from '@/features/precision-agriculture/stores/useAgriMapStore'
import type { AgriMapStyle } from '@/features/precision-agriculture/stores/useAgriMapStore'
import { useAgriLayerStore } from '@/features/precision-agriculture/stores/useAgriLayerStore'
import { useAgricultureStore } from '@/stores/useAgricultureStore'
import { AGRI_LAYERS } from '@/features/precision-agriculture/config/layers.config'
import type { NdviLevel, MachineType, MachineStatus, AlertSeverity } from '@/types/precision-agriculture'

const NDVI_COLOR: Record<NdviLevel, string> = {
  healthy: '#22c55e',
  'mild-stress': '#eab308',
  drought: '#ef4444',
  unknown: '#6b7280',
}

const MACHINE_COLOR: Record<MachineType, string> = {
  tractor: '#60C8F0',
  'sprayer-drone': '#2EA38C',
  harvester: '#FFB81F',
}

const MACHINE_ICON: Record<MachineType, string> = {
  tractor: 'tractor',
  'sprayer-drone': 'drone',
  harvester: 'package',
}

const MACHINE_STATUS_CLASS: Record<MachineStatus, string> = {
  active: 'ring-2 ring-success-base',
  idle: 'ring-2 ring-warning-base',
  charging: 'ring-2 ring-info-base',
}

const ALERT_COLOR: Record<AlertSeverity, string> = {
  critical: '#ef4444',
  warning: '#f97316',
  info: '#3b82f6',
}

const MAP_STYLE: Record<string, string> = {
  'satellite-streets': 'mapbox://styles/mapbox/satellite-streets-v12',
  satellite: 'mapbox://styles/mapbox/satellite-v9',
  dark: 'mapbox://styles/mapbox/dark-v11',
  outdoors: 'mapbox://styles/mapbox/outdoors-v12',
}

export function AgriMapBridge() {
  const mapRef = useRef<MapboxWrapperRef>(null)
  const markersRef = useRef<mapboxgl.Marker[]>([])

  const { activeStyle, setActiveStyle, setHoveredFeature, openModal, zoomTarget, setZoomTarget, sidebarOpen } = useAgriMapStore()
  const layers = useAgriLayerStore((s) => s.layers)
  const { zones, soilSensors, machines, pestAlerts } = useAgricultureStore()

  // ── Theme → map style (MutationObserver — works with any theme system) ──────
  useEffect(() => {
    function syncFromDom() {
      const isDark = document.documentElement.classList.contains('dark')
      const target: AgriMapStyle = isDark ? 'dark' : 'satellite-streets'
      setActiveStyle(target)
    }

    syncFromDom() // apply on mount

    const observer = new MutationObserver(syncFromDom)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  // ── Map style → theme (hanya saat switch ke dark) ────────────────────────
  useEffect(() => {
    if (activeStyle !== 'dark') return
    const root = document.documentElement
    root.classList.remove('light')
    root.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  }, [activeStyle])

  // ── Resize map after sidebar transition ──────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return
    const t = setTimeout(() => map.resize(), 300)
    return () => clearTimeout(t)
  }, [sidebarOpen])

  // ── Layer visibility ──────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map?.isStyleLoaded()) return
    AGRI_LAYERS.forEach(({ id, mapLayerId }) => {
      if (map.getLayer(mapLayerId)) {
        map.setLayoutProperty(mapLayerId, 'visibility', layers[id] ? 'visible' : 'none')
      }
    })
  }, [layers])

  // ── NDVI zone fill layer data ─────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map?.isStyleLoaded() || !zones.length) return

    const features: GeoJSON.Feature<GeoJSON.Polygon>[] = zones.map((zone, i) => {
      const base: [number, number] = [107.612 + i * 0.007, -6.900 - i * 0.008]
      const poly: [number, number][] = [
        [base[0], base[1]],
        [base[0] + 0.006, base[1]],
        [base[0] + 0.006, base[1] - 0.007],
        [base[0], base[1] - 0.007],
        [base[0], base[1]],
      ]
      return {
        type: 'Feature',
        geometry: { type: 'Polygon', coordinates: [poly] },
        properties: {
          id: zone.id,
          name: zone.name,
          cropType: zone.cropType,
          ndviLevel: zone.ndviLevel,
          ndviScore: zone.ndviScore,
          yieldEstimateKgHa: zone.yieldEstimateKgHa,
          waterStressPct: zone.waterStressPct,
          color: NDVI_COLOR[zone.ndviLevel],
        },
      }
    })

    const src = map.getSource('agri-ndvi-source') as mapboxgl.GeoJSONSource | undefined
    src?.setData({ type: 'FeatureCollection', features })
  }, [zones])

  // ── Soil sensor circle data ───────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map?.isStyleLoaded() || !soilSensors.length) return

    const features: GeoJSON.Feature<GeoJSON.Point>[] = soilSensors.map((s) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: s.lngLat },
      properties: {
        id: s.id,
        name: s.name,
        moisture: s.moisture,
        temperature: s.temperature,
        nitrogen: s.nitrogen,
        phosphorus: s.phosphorus,
        potassium: s.potassium,
        lastUpdated: s.lastUpdated,
      },
    }))

    const src = map.getSource('agri-soil-sensor-source') as mapboxgl.GeoJSONSource | undefined
    src?.setData({ type: 'FeatureCollection', features })
  }, [soilSensors])

  // ── Pest alert circle data ────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map?.isStyleLoaded() || !pestAlerts.length) return

    const features: GeoJSON.Feature<GeoJSON.Point>[] = pestAlerts.map((a) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: a.coordinates },
      properties: {
        id: a.id,
        type: a.type,
        severity: a.severity,
        zoneName: a.zoneName,
        detectedAt: a.detectedAt,
        description: a.description,
        color: ALERT_COLOR[a.severity],
      },
    }))

    const src = map.getSource('agri-pest-alert-source') as mapboxgl.GeoJSONSource | undefined
    src?.setData({ type: 'FeatureCollection', features })
  }, [pestAlerts])

  // ── Machine HTML markers + route lines ────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map) return

    markersRef.current.forEach((m) => m.remove())
    markersRef.current = []

    if (map.isStyleLoaded()) updateRoutes(map)

    machines.forEach((machine) => {
      const el = document.createElement('div')
      const root = createRoot(el)
      const color = MACHINE_COLOR[machine.type]
      const icon = MACHINE_ICON[machine.type]
      const statusClass = MACHINE_STATUS_CLASS[machine.status]

      root.render(
        <div
          className={`flex items-center justify-center w-8 h-8 rounded-full bg-background-secondary border border-border-primary cursor-pointer ${statusClass}`}
          style={{ color }}
          title={machine.name}
        >
          <i className={`ph-fill ph-${icon} text-sm`} />
        </div>
      )

      el.addEventListener('click', () =>
        openModal({
          type: 'marker',
          id: machine.id,
          lngLat: machine.lngLat,
          data: {
            name: machine.name,
            type: machine.type,
            status: machine.status,
            battery: `${machine.batteryPct}%`,
            tank: `${machine.tankPct}%`,
            speed: `${machine.speed} km/h`,
            zone: machine.zone,
          },
        })
      )

      el.addEventListener('mouseenter', () =>
        setHoveredFeature({
          type: 'marker',
          id: machine.id,
          lngLat: machine.lngLat,
          data: { name: machine.name, status: machine.status, battery: `${machine.batteryPct}%` },
        })
      )
      el.addEventListener('mouseleave', () => setHoveredFeature(null))

      const marker = new mapboxgl.Marker({ element: el }).setLngLat(machine.lngLat).addTo(map)
      markersRef.current.push(marker)
    })

    return () => { markersRef.current.forEach((m) => m.remove()) }
  }, [machines])

  function updateRoutes(map: mapboxgl.Map) {
    const routeFeatures: GeoJSON.Feature<GeoJSON.LineString>[] = machines
      .filter((m) => m.routePath.length >= 2)
      .map((m) => ({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: m.routePath },
        properties: { id: m.id, name: m.name, type: m.type },
      }))

    const src = map.getSource('agri-machine-route-source') as mapboxgl.GeoJSONSource | undefined
    src?.setData({ type: 'FeatureCollection', features: routeFeatures })
  }

  // ── Zoom target ───────────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current?.getMap()
    if (!map || !zoomTarget) return
    map.flyTo({ center: zoomTarget.lngLat, zoom: zoomTarget.zoom ?? 14, duration: 1200 })
    setZoomTarget(null)
  }, [zoomTarget])

  // ── Register all sources + layers (called on initial load + after style change) ──
  function registerLayers(map: mapboxgl.Map) {
    // NDVI fill
    map.addSource('agri-ndvi-source', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
    map.addLayer({
      id: 'agri-ndvi-fill',
      type: 'fill',
      source: 'agri-ndvi-source',
      paint: {
        'fill-color': ['get', 'color'],
        'fill-opacity': 0.55,
      },
    })
    map.addLayer({
      id: 'agri-ndvi-outline',
      type: 'line',
      source: 'agri-ndvi-source',
      paint: { 'line-color': '#232426', 'line-width': 1 },
    })

    // NDVI zone labels
    map.addLayer({
      id: 'agri-ndvi-label',
      type: 'symbol',
      source: 'agri-ndvi-source',
      layout: {
        'text-field': ['get', 'name'],
        'text-size': 11,
        'text-anchor': 'center',
      },
      paint: { 'text-color': '#ffffff', 'text-halo-color': '#000000', 'text-halo-width': 1 },
    })

    // Hover / click on NDVI zones
    map.on('mousemove', 'agri-ndvi-fill', (e) => {
      if (!e.features?.length) return
      const p = e.features[0].properties ?? {}
      setHoveredFeature({
        type: 'layer',
        id: p.id ?? '',
        lngLat: [e.lngLat.lng, e.lngLat.lat],
        data: {
          'Zona': p.name,
          'Tanaman': p.cropType,
          'NDVI Score': p.ndviScore,
          'Status': p.ndviLevel,
          'Water Stress': `${p.waterStressPct}%`,
        },
      })
      map.getCanvas().style.cursor = 'pointer'
    })
    map.on('mouseleave', 'agri-ndvi-fill', () => {
      setHoveredFeature(null)
      map.getCanvas().style.cursor = ''
    })
    map.on('click', 'agri-ndvi-fill', (e) => {
      if (!e.features?.length) return
      const p = e.features[0].properties ?? {}
      openModal({
        type: 'layer',
        id: p.id ?? '',
        lngLat: [e.lngLat.lng, e.lngLat.lat],
        data: {
          name: p.name,
          cropType: p.cropType,
          ndviLevel: p.ndviLevel,
          ndviScore: p.ndviScore,
          yieldEstimateKgHa: p.yieldEstimateKgHa,
          waterStressPct: `${p.waterStressPct}%`,
        },
      })
    })

    // Soil sensors
    map.addSource('agri-soil-sensor-source', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
    map.addLayer({
      id: 'agri-soil-sensor-circle',
      type: 'circle',
      source: 'agri-soil-sensor-source',
      paint: {
        'circle-radius': 7,
        'circle-color': '#FFB81F',
        'circle-stroke-width': 2,
        'circle-stroke-color': '#232426',
      },
    })
    map.on('mousemove', 'agri-soil-sensor-circle', (e) => {
      if (!e.features?.length) return
      const p = e.features[0].properties ?? {}
      setHoveredFeature({
        type: 'layer',
        id: p.id ?? '',
        lngLat: [e.lngLat.lng, e.lngLat.lat],
        data: {
          'Sensor': p.name,
          'Kelembapan': `${p.moisture}%`,
          'Suhu': `${p.temperature}°C`,
          'N': `${p.nitrogen} mg/kg`,
          'P': `${p.phosphorus} mg/kg`,
          'K': `${p.potassium} mg/kg`,
        },
      })
      map.getCanvas().style.cursor = 'pointer'
    })
    map.on('mouseleave', 'agri-soil-sensor-circle', () => {
      setHoveredFeature(null)
      map.getCanvas().style.cursor = ''
    })
    map.on('click', 'agri-soil-sensor-circle', (e) => {
      if (!e.features?.length) return
      const p = e.features[0].properties ?? {}
      openModal({
        type: 'layer',
        id: p.id ?? '',
        lngLat: [e.lngLat.lng, e.lngLat.lat],
        data: {
          name: p.name,
          moisture: `${p.moisture}%`,
          temperature: `${p.temperature}°C`,
          nitrogen: `${p.nitrogen} mg/kg`,
          phosphorus: `${p.phosphorus} mg/kg`,
          potassium: `${p.potassium} mg/kg`,
          lastUpdated: p.lastUpdated,
        },
      })
    })

    // Machine routes
    map.addSource('agri-machine-route-source', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
    map.addLayer({
      id: 'agri-machine-route-line',
      type: 'line',
      source: 'agri-machine-route-source',
      paint: {
        'line-color': '#60C8F0',
        'line-width': 2,
        'line-dasharray': [4, 2],
        'line-opacity': 0.7,
      },
    })

    // Pest alerts
    map.addSource('agri-pest-alert-source', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } })
    map.addLayer({
      id: 'agri-pest-alert-circle',
      type: 'circle',
      source: 'agri-pest-alert-source',
      paint: {
        'circle-radius': 10,
        'circle-color': ['get', 'color'],
        'circle-opacity': 0.85,
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
      },
    })
    map.on('mousemove', 'agri-pest-alert-circle', (e) => {
      if (!e.features?.length) return
      const p = e.features[0].properties ?? {}
      setHoveredFeature({
        type: 'layer',
        id: p.id ?? '',
        lngLat: [e.lngLat.lng, e.lngLat.lat],
        data: {
          'Tipe': p.type,
          'Zona': p.zoneName,
          'Severity': p.severity,
        },
      })
      map.getCanvas().style.cursor = 'pointer'
    })
    map.on('mouseleave', 'agri-pest-alert-circle', () => {
      setHoveredFeature(null)
      map.getCanvas().style.cursor = ''
    })
    map.on('click', 'agri-pest-alert-circle', (e) => {
      if (!e.features?.length) return
      const p = e.features[0].properties ?? {}
      openModal({
        type: 'layer',
        id: p.id ?? '',
        lngLat: [e.lngLat.lng, e.lngLat.lat],
        data: {
          name: p.type,
          zona: p.zoneName,
          severity: p.severity,
          detectedAt: p.detectedAt,
          description: p.description,
        },
      })
    })
  }

  function handleMapLoad(map: mapboxgl.Map) {
    registerLayers(map)
    // Re-register sources + layers every time the base style changes, then repopulate data
    map.on('style.load', () => {
      registerLayers(map)
      repopulateData(map)
    })
  }

  function repopulateData(map: mapboxgl.Map) {
    // Repopulate zones
    const zoneFeatures: GeoJSON.Feature<GeoJSON.Polygon>[] = zones.map((zone, i) => {
      const base: [number, number] = [107.612 + i * 0.007, -6.900 - i * 0.008]
      const poly: [number, number][] = [
        [base[0], base[1]],
        [base[0] + 0.006, base[1]],
        [base[0] + 0.006, base[1] - 0.007],
        [base[0], base[1] - 0.007],
        [base[0], base[1]],
      ]
      return {
        type: 'Feature',
        geometry: { type: 'Polygon', coordinates: [poly] },
        properties: {
          id: zone.id, name: zone.name, cropType: zone.cropType,
          ndviLevel: zone.ndviLevel, ndviScore: zone.ndviScore,
          yieldEstimateKgHa: zone.yieldEstimateKgHa, waterStressPct: zone.waterStressPct,
          color: NDVI_COLOR[zone.ndviLevel],
        },
      }
    });
    (map.getSource('agri-ndvi-source') as mapboxgl.GeoJSONSource | undefined)
      ?.setData({ type: 'FeatureCollection', features: zoneFeatures })

    // Repopulate soil sensors
    const sensorFeatures: GeoJSON.Feature<GeoJSON.Point>[] = soilSensors.map((s) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: s.lngLat },
      properties: { id: s.id, name: s.name, moisture: s.moisture, temperature: s.temperature, nitrogen: s.nitrogen, phosphorus: s.phosphorus, potassium: s.potassium, lastUpdated: s.lastUpdated },
    }));
    (map.getSource('agri-soil-sensor-source') as mapboxgl.GeoJSONSource | undefined)
      ?.setData({ type: 'FeatureCollection', features: sensorFeatures })

    // Repopulate pest alerts
    const alertFeatures: GeoJSON.Feature<GeoJSON.Point>[] = pestAlerts.map((a) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: a.coordinates },
      properties: { id: a.id, type: a.type, severity: a.severity, zoneName: a.zoneName, detectedAt: a.detectedAt, description: a.description, color: ALERT_COLOR[a.severity] },
    }));
    (map.getSource('agri-pest-alert-source') as mapboxgl.GeoJSONSource | undefined)
      ?.setData({ type: 'FeatureCollection', features: alertFeatures })

    // Repopulate machine routes
    const routeFeatures: GeoJSON.Feature<GeoJSON.LineString>[] = machines
      .filter((m) => m.routePath.length >= 2)
      .map((m) => ({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: m.routePath },
        properties: { id: m.id, name: m.name, type: m.type },
      }));
    (map.getSource('agri-machine-route-source') as mapboxgl.GeoJSONSource | undefined)
      ?.setData({ type: 'FeatureCollection', features: routeFeatures })
  }

  return (
    <MapboxWrapper
      ref={mapRef}
      mapStyle={MAP_STYLE[activeStyle] ?? MAP_STYLE['satellite-streets']}
      center={[107.621, -6.912]}
      zoom={13.5}
      height="100%"
      width="100%"
      onLoad={handleMapLoad}
    />
  )
}
