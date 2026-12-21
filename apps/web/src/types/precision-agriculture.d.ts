export type NdviLevel = 'healthy' | 'mild-stress' | 'drought' | 'unknown'
export type MachineType = 'tractor' | 'sprayer-drone' | 'harvester'
export type MachineStatus = 'active' | 'idle' | 'charging'
export type AlertSeverity = 'critical' | 'warning' | 'info'

export interface TSoilSensor {
  id: string
  name: string
  lngLat: [number, number]
  moisture: number       // %
  temperature: number    // °C
  nitrogen: number       // mg/kg
  phosphorus: number     // mg/kg
  potassium: number      // mg/kg
  lastUpdated: string
}

export interface TMachine {
  id: string
  name: string
  type: MachineType
  status: MachineStatus
  lngLat: [number, number]
  batteryPct: number
  tankPct: number
  speed: number          // km/h
  zone: string
  routePath: [number, number][]
}

export interface TZone {
  id: string
  name: string
  cropType: string
  plantingDate: string
  areaHa: number
  ndviLevel: NdviLevel
  ndviScore: number      // 0–1
  yieldEstimateKgHa: number
  waterStressPct: number
}

export interface TPestAlert {
  id: string
  zoneId: string
  zoneName: string
  coordinates: [number, number]
  type: string
  severity: AlertSeverity
  detectedAt: string
  description: string
}

export interface TMicroClimate {
  zoneId: string
  frostRisk: boolean
  windSpeed: number      // km/h
  humidity: number       // %
  temperature: number    // °C
}

export interface TAgricultureOverview {
  totalAreaHa: number
  waterStressAreaPct: number
  avgNdviScore: number
  activeAlerts: number
  activeMachines: number
}
