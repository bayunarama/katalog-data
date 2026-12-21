import type { AgriLayerId } from '../stores/useAgriLayerStore'

export interface TAgriLayerConfig {
  id: AgriLayerId
  label: string
  group: string
  icon: string
  mapLayerId: string
  mapSourceId: string
  layerType: 'fill' | 'circle' | 'line' | 'symbol'
  defaultVisible: boolean
  legend?: {
    type: 'exact'
    items: { color: string; label: string }[]
  }
}

export const AGRI_LAYERS: TAgriLayerConfig[] = [
  {
    id: 'NDVI_FILL',
    label: 'NDVI Spectral Layer',
    group: 'VEGETATION',
    icon: 'leaf',
    mapLayerId: 'agri-ndvi-fill',
    mapSourceId: 'agri-ndvi-source',
    layerType: 'fill',
    defaultVisible: true,
    legend: {
      type: 'exact',
      items: [
        { color: '#22c55e', label: 'Subur (NDVI > 0.7)' },
        { color: '#eab308', label: 'Stres Ringan (0.4–0.7)' },
        { color: '#ef4444', label: 'Kekeringan / Penyakit (< 0.4)' },
      ],
    },
  },
  {
    id: 'SOIL_SENSOR_CIRCLE',
    label: 'IoT Soil Sensors',
    group: 'SENSORS',
    icon: 'broadcast',
    mapLayerId: 'agri-soil-sensor-circle',
    mapSourceId: 'agri-soil-sensor-source',
    layerType: 'circle',
    defaultVisible: true,
  },
  {
    id: 'MACHINE_ROUTE',
    label: 'Machine Routes',
    group: 'MACHINERY',
    icon: 'path',
    mapLayerId: 'agri-machine-route-line',
    mapSourceId: 'agri-machine-route-source',
    layerType: 'line',
    defaultVisible: true,
  },
  {
    id: 'MACHINE_MARKER',
    label: 'Active Machinery',
    group: 'MACHINERY',
    icon: 'tractor',
    mapLayerId: 'agri-machine-marker',
    mapSourceId: 'agri-machine-source',
    layerType: 'circle',
    defaultVisible: true,
    legend: {
      type: 'exact',
      items: [
        { color: '#60C8F0', label: 'Traktor' },
        { color: '#2EA38C', label: 'Sprayer Drone' },
      ],
    },
  },
  {
    id: 'MICRO_CLIMATE_FILL',
    label: 'Micro-Climate Grid',
    group: 'CLIMATE',
    icon: 'cloud-lightning',
    mapLayerId: 'agri-micro-climate-fill',
    mapSourceId: 'agri-micro-climate-source',
    layerType: 'fill',
    defaultVisible: false,
  },
  {
    id: 'PEST_ALERT_CIRCLE',
    label: 'Pest & Disease Alerts',
    group: 'ALERTS',
    icon: 'warning-circle',
    mapLayerId: 'agri-pest-alert-circle',
    mapSourceId: 'agri-pest-alert-source',
    layerType: 'circle',
    defaultVisible: true,
    legend: {
      type: 'exact',
      items: [
        { color: '#ef4444', label: 'Critical' },
        { color: '#f97316', label: 'Warning' },
        { color: '#3b82f6', label: 'Info' },
      ],
    },
  },
]

export const AGRI_LAYERS_BY_GROUP: Record<string, TAgriLayerConfig[]> = AGRI_LAYERS.reduce(
  (acc, layer) => {
    if (!acc[layer.group]) acc[layer.group] = []
    acc[layer.group].push(layer)
    return acc
  },
  {} as Record<string, TAgriLayerConfig[]>
)

export const AGRI_GROUP_ORDER = ['VEGETATION', 'SENSORS', 'MACHINERY', 'CLIMATE', 'ALERTS']

export const AGRI_GROUP_CONFIG: Record<string, { label: string; icon: string }> = {
  VEGETATION: { label: 'Vegetasi', icon: 'plant' },
  SENSORS: { label: 'Sensor Tanah', icon: 'broadcast' },
  MACHINERY: { label: 'Mesin Lapangan', icon: 'tractor' },
  CLIMATE: { label: 'Mikro-Iklim', icon: 'cloud' },
  ALERTS: { label: 'Hama & Penyakit', icon: 'warning' },
}
