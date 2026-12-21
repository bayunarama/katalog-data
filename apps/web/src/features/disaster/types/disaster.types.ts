import type { MarkerStatus } from '@/config/map/marker-styles.config'

export type LayerGroup = 'BAHAYA' | 'EVAKUASI' | 'RESPONS' | 'INFRASTRUKTUR'

export type LayerId =
  | 'DANGER_ZONE_CRITICAL'
  | 'DANGER_ZONE_ALERT'
  | 'AFFECTED_AREA'
  | 'FLOOD_DEPTH'
  | 'EVACUATION_ROUTE'
  | 'EVACUATION_ROUTE_BLOCKED'
  | 'SHELTER_POINT'
  | (string & {})

export type IncidentType =
  | 'FLOOD'
  | 'EARTHQUAKE'
  | 'WILDFIRE'
  | 'LANDSLIDE'
  | 'TSUNAMI'
  | 'VOLCANIC'

export type ResourceType = 'RESCUE_TEAM' | 'AMBULANCE' | 'HELICOPTER' | 'FIRE_TRUCK' | 'SUPPLY_TRUCK'

export type SensorStatus = 'CRITICAL' | 'ALERT' | 'NORMAL' | 'OFFLINE'

export interface TIncident {
  id: string
  type: IncidentType
  lngLat: [number, number]
  status: MarkerStatus
  iconName: string
  severity: 'critical' | 'alert' | 'normal'
  data?: Record<string, unknown>
  hover?: { enabled: boolean; popupFields?: string[] }
  click?: { enabled: boolean; action: 'modal' | 'flyTo' | 'custom' }
}

export interface TResource {
  id: string
  type: ResourceType
  name: string
  lngLat: [number, number]
  status: MarkerStatus
  iconName: string
  available: boolean
  data?: Record<string, unknown>
  hover?: { enabled: boolean }
  click?: { enabled: boolean; action: 'modal' | 'flyTo' | 'custom' }
}

export interface TEmergencyCall {
  id: string
  message: string
  lngLat: [number, number]
  urgency: 'critical' | 'high' | 'medium' | 'low'
  timestamp: string
  reporterName?: string
  hasMedia?: boolean
}

export interface TSensorReading {
  id: string
  name: string
  value: number
  unit: string
  status: SensorStatus
  timestamp: string
}

export interface TShelter {
  id: string
  name: string
  lngLat: [number, number]
  capacity: number
  occupied: number
  status: 'open' | 'full' | 'closed'
}

export interface TImpactSummary {
  estimatedVictims: number
  evacuated: number
  buildingsDamaged: number
  areasAffectedKm2: number
  activeShelters: number
  rescueTeamsDeployed: number
}
