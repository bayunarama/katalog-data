export interface TInfraMetrics {
  avgLatencyMs: number
  latencyDelta: number
  resourceSlackPct: number
  slackDelta: number
  mttrMinutes: number
  mttrDelta: number
  buildSuccessRate: number
  buildDelta: number
}

export interface TResourceAllocation {
  nodes: string[]
  series: Array<{ name: string; data: number[] }>
}

export interface TSystemLoad {
  hours: string[]
  days: string[]
  values: number[][]
}

export interface TInfraHealthData {
  metrics: TInfraMetrics
  resourceAllocation: TResourceAllocation
  systemLoad: TSystemLoad
}

export interface TInfraHealthResponse {
  metaData: { status: boolean; title: string; updatedAt: string }
  data: TInfraHealthData
}
