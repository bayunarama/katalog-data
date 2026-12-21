export type TInventoryStatus = 'Published' | 'In Progress' | 'Archived' | 'Error'
export type TInventoryCategory = 'Architecture' | 'Product Review' | 'Tech Tutorial'

export interface TInventoryAsset {
  id: string
  name: string
  category: TInventoryCategory
  storageSize: number
  status: TInventoryStatus
  tags: string[]
}

export interface TInventoryMetaData {
  status: boolean
  title: string
  total: number
  page: number
  perPage: number
}

export interface TInventoryResponse {
  metaData: TInventoryMetaData
  data: TInventoryAsset[]
}

export interface TInventoryKpi {
  totalActiveAssets: number
  newAssetsThisWeek: number
  openIncidents: number
  criticalAlerts: number
  processingQueue: number
  avgProcessingSpeed: number
  queueCapacityPercent: number
  resolvedToday: number
  efficiencyPercent: number
  lastSyncSeconds: number
}
