import type { TInventoryStatus, TInventoryCategory } from '@/types/inventory'

export const ALL_STATUSES: TInventoryStatus[] = ['Published', 'In Progress', 'Archived', 'Error']
export const ALL_CATEGORIES: TInventoryCategory[] = ['Architecture', 'Product Review', 'Tech Tutorial']
export const PAGE_SIZE_OPTIONS = [10, 25, 50]
export const BADGE_BASE = 'text-label-sm px-1.5 py-0.5'

export const STATUS_CLASSES: Record<TInventoryStatus, string> = {
  Published: 'bg-success-light text-success font-medium',
  'In Progress': 'bg-warning-light text-warning font-medium',
  Archived: 'bg-neutral-soft text-font-secondary font-medium',
  Error: 'bg-error-light text-error-bold font-medium',
}

export const CATEGORY_CLASSES: Record<TInventoryCategory, string> = {
  Architecture: 'bg-primary-light text-primary-bold font-medium',
  'Product Review': 'bg-secondary-light text-secondary-bold font-medium',
  'Tech Tutorial': 'bg-quinary-light text-quinary font-medium',
}

export const KPI = {
  totalActiveAssets: 1248,
  newAssetsThisWeek: 42,
  openIncidents: 7,
  criticalAlerts: 2,
  processingQueue: 18,
  avgProcessingSpeed: 1.4,
  queueCapacityPercent: 72,
  resolvedToday: 142,
  efficiencyPercent: 8.3,
}

export function formatSize(gb: number) {
  if (gb < 1) return `${(gb * 1024).toFixed(0)} MB`
  return `${gb.toFixed(1)} GB`
}
