export type VesselType = 'container' | 'tanker' | 'bulk' | 'chemical'
export type VesselStatus = 'transit' | 'anchored' | 'delayed' | 'critical'
export type AnomalySeverity = 'error' | 'warning'
export type AnomalyType = 'ais-dark' | 'off-route' | 'stationary'
export type CongestionStatus = 'low' | 'moderate' | 'high' | 'critical'

export interface TVessel {
  id: string
  name: string
  imo: string
  type: VesselType
  status: VesselStatus
  lngLat: [number, number]
  eta: string
  route: string
  delayHours?: number
  delayReason?: string
}

export interface TFleetSummary {
  total: number
  inTransit: number
  anchored: number
  delayed: number
  critical: number
  alerts: number
  ciiAvg: string
}

export interface TPortCongestion {
  port: string
  percentage: number
  status: CongestionStatus
}

export interface TAnomaly {
  vesselName: string
  type: AnomalyType
  severity: AnomalySeverity
  description: string
}

export interface TFuelSpeedPoint {
  speed: number
  fuel: number
}

export interface TMaritimeFleetPayload {
  summary: TFleetSummary
  vessels: TVessel[]
  portCongestion: TPortCongestion[]
  anomalies: TAnomaly[]
  fuelSpeedData: TFuelSpeedPoint[]
}
