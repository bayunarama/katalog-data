export interface TSparkline extends Array<number> {}

export interface TCongestionIndex {
  value: number
  unit: string
  status: 'normal' | 'warning' | 'critical'
  changeVs30Min: number
  sparkline: number[]
}

export interface TAverageNetworkSpeed {
  value: number
  unit: string
  freeFlowSpeed: number
  deviation: number
  deviationPercent: number
  sparkline: number[]
}

export interface TIncidentBreakdown {
  count: number
  impact: 'high' | 'medium' | 'low'
}

export interface TActiveIncidents {
  total: number
  breakdown: {
    accident: TIncidentBreakdown
    roadwork: TIncidentBreakdown
    breakdown: TIncidentBreakdown
  }
  newInLast5Min: number
  sparkline: number[]
}

export interface TRealTimeStatus {
  congestionIndex: TCongestionIndex
  averageNetworkSpeed: TAverageNetworkSpeed
  activeIncidents: TActiveIncidents
}

export interface TTravelTimeIndex {
  value: number
  unit: string
  status: 'normal' | 'warning' | 'critical'
  avgDelayPer10Km: number
  sparkline: number[]
}

export interface TRouteReliabilityScore {
  value: number
  unit: string
  threshold: number
  status: 'normal' | 'warning' | 'critical'
  sparkline: number[]
}

export interface TBottleneckSeverityScore {
  value: number
  unit: string
  status: 'normal' | 'warning' | 'critical'
  topBottleneck: string
  durationMin: number
  lengthKm: number
  sparkline: number[]
}

export interface TEfficiency {
  travelTimeIndex: TTravelTimeIndex
  routeReliabilityScore: TRouteReliabilityScore
  bottleneckSeverityScore: TBottleneckSeverityScore
}

export interface TInflowOutflow {
  inflow: number
  outflow: number
  unit: string
  vcRatio: number
  vcStatus: 'normal' | 'warning' | 'critical'
  sparkline: number[]
}

export interface TPeakLoadHour {
  estimatedTime: string
  minutesUntilPeak: number
  confidence: number
  sparkline: number[]
}

export interface TVehicleCompositionSnapshot {
  private: number
  public: number
  logistics: number
}

export interface TVehicleComposition {
  private: number
  publicTransport: number
  logistics: number
  unit: string
  sparkline: TVehicleCompositionSnapshot[]
}

export interface TVolumeCapacity {
  inflowOutflow: TInflowOutflow
  peakLoadHour: TPeakLoadHour
  vehicleComposition: TVehicleComposition
}

export interface TTrafficAnalyticsData {
  realTimeStatus: TRealTimeStatus
  efficiency: TEfficiency
  volumeCapacity: TVolumeCapacity
}

export interface TTrafficAnalyticsResponse {
  metaData: {
    status: boolean
    title: string
    lastUpdated: string
  }
  data: TTrafficAnalyticsData
}
