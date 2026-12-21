import { LAYER_PAINT } from '@/config/map/layer-paint.config'
import type { LayerGroup, LayerId } from '../types/disaster.types'

export type TMapLayerConfig = {
  id: LayerId
  label: string
  group: LayerGroup
  icon?: string
  defaultVisible: boolean
  mapLayerId: string
  mapSourceId?: string
  layerType: 'fill' | 'circle' | 'line' | 'symbol' | 'heatmap'
  sourceType: 'geojson' | 'vector' | 'raster'
  paint?: object
  layout?: object
  hover?: { enabled: boolean; popupFields?: string[] }
  click?: { enabled: boolean; action: 'modal' | 'flyTo' | 'custom' }
  legend?: {
    type: 'exact'
    items: { color: string; label: string }[]
  } | {
    type: 'range'
    min: number
    max: number
    unit?: string
    colorStops: { value: number; color: string }[]
  }
}

export const DISASTER_LAYERS: TMapLayerConfig[] = [
  {
    id: 'DANGER_ZONE_CRITICAL',
    label: 'Zona Kritis (Merah)',
    group: 'BAHAYA',
    icon: 'warning-octagon',
    defaultVisible: true,
    mapLayerId: 'layer-danger-critical',
    layerType: 'fill',
    sourceType: 'geojson',
    paint: LAYER_PAINT.dangerZoneCritical.paint,
    hover: { enabled: true, popupFields: ['name', 'type', 'affected_pop'] },
    legend: { type: 'exact', items: [{ color: 'var(--color-error-500)', label: 'Zona Kritis' }] },
  },
  {
    id: 'DANGER_ZONE_ALERT',
    label: 'Zona Waspada (Kuning)',
    group: 'BAHAYA',
    icon: 'warning',
    defaultVisible: true,
    mapLayerId: 'layer-danger-alert',
    layerType: 'fill',
    sourceType: 'geojson',
    paint: LAYER_PAINT.dangerZoneAlert.paint,
    hover: { enabled: true, popupFields: ['name', 'type', 'affected_pop'] },
    legend: { type: 'exact', items: [{ color: 'var(--color-warning-400)', label: 'Zona Waspada' }] },
  },
  {
    id: 'AFFECTED_AREA',
    label: 'Area Terdampak',
    group: 'BAHAYA',
    icon: 'map-trifold',
    defaultVisible: false,
    mapLayerId: 'layer-affected-area',
    layerType: 'fill',
    sourceType: 'geojson',
    paint: LAYER_PAINT.affectedArea.paint,
    legend: { type: 'exact', items: [{ color: 'var(--color-warning-300)', label: 'Terdampak' }] },
  },
  {
    id: 'EVACUATION_ROUTE',
    label: 'Jalur Evakuasi Aktif',
    group: 'EVAKUASI',
    icon: 'navigation-arrow',
    defaultVisible: true,
    mapLayerId: 'layer-evac-route',
    layerType: 'line',
    sourceType: 'geojson',
    paint: LAYER_PAINT.evacuationRoute.paint,
    hover: { enabled: true, popupFields: ['name', 'distance_km', 'status'] },
    legend: { type: 'exact', items: [{ color: 'var(--color-success-500)', label: 'Jalur Aktif' }] },
  },
  {
    id: 'EVACUATION_ROUTE_BLOCKED',
    label: 'Jalur Terblokir',
    group: 'EVAKUASI',
    icon: 'prohibit',
    defaultVisible: true,
    mapLayerId: 'layer-evac-blocked',
    layerType: 'line',
    sourceType: 'geojson',
    paint: LAYER_PAINT.evacuationRouteBlocked.paint,
    legend: { type: 'exact', items: [{ color: 'var(--color-error-500)', label: 'Jalur Terblokir' }] },
  },
  {
    id: 'SHELTER_POINT',
    label: 'Titik Pengungsian',
    group: 'INFRASTRUKTUR',
    icon: 'house-simple',
    defaultVisible: true,
    mapLayerId: 'layer-shelter',
    layerType: 'circle',
    sourceType: 'geojson',
    paint: LAYER_PAINT.shelterPoint.paint,
    hover: { enabled: true, popupFields: ['name', 'capacity', 'occupied'] },
    click: { enabled: true, action: 'modal' },
    legend: { type: 'exact', items: [{ color: 'var(--color-info-500)', label: 'Pengungsian' }] },
  },
]

export const DISASTER_LAYERS_BY_GROUP: Record<LayerGroup, TMapLayerConfig[]> = {
  BAHAYA: DISASTER_LAYERS.filter((l) => l.group === 'BAHAYA'),
  EVAKUASI: DISASTER_LAYERS.filter((l) => l.group === 'EVAKUASI'),
  RESPONS: DISASTER_LAYERS.filter((l) => l.group === 'RESPONS'),
  INFRASTRUKTUR: DISASTER_LAYERS.filter((l) => l.group === 'INFRASTRUKTUR'),
}

export const DEFAULT_LAYER_VISIBILITY: Record<LayerId, boolean> = Object.fromEntries(
  DISASTER_LAYERS.map((l) => [l.id, l.defaultVisible])
) as Record<LayerId, boolean>

export const GROUP_LABELS: Record<LayerGroup, { label: string; icon: string }> = {
  BAHAYA: { label: 'Zona Bahaya', icon: 'warning-octagon' },
  EVAKUASI: { label: 'Evakuasi', icon: 'navigation-arrow' },
  RESPONS: { label: 'Respons', icon: 'first-aid' },
  INFRASTRUKTUR: { label: 'Infrastruktur', icon: 'buildings' },
}

export const GROUP_ORDER: LayerGroup[] = ['BAHAYA', 'EVAKUASI', 'RESPONS', 'INFRASTRUKTUR']
