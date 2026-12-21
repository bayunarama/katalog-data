import { useEffect, useState, useMemo, useCallback, useRef } from 'react'
import { useInventoryStore } from '@/stores/useInventoryStore'
import type { TInventoryAsset, TInventoryStatus, TInventoryCategory } from '@/types/inventory'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { MetricCard } from './cards/MetricCard'
import { CopyableId } from './parts/CopyableId'
import { AddAssetModal } from './parts/AddAssetModal'
import {
  KPI,
  ALL_STATUSES,
  ALL_CATEGORIES,
  PAGE_SIZE_OPTIONS,
  BADGE_BASE,
  STATUS_CLASSES,
  CATEGORY_CLASSES,
  formatSize,
} from './inventory.config'

export function InventoryFeature() {
  const { assets: serverAssets, loading, error, fetch } = useInventoryStore()
  const [localAssets, setLocalAssets] = useState<TInventoryAsset[]>([])
  const [searchRaw, setSearchRaw] = useState('')
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<TInventoryStatus | 'all'>('all')
  const [filterCategory, setFilterCategory] = useState<TInventoryCategory | 'all'>('all')
  const [showModal, setShowModal] = useState(false)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [sortDir, setSortDir] = useState<'asc' | 'desc' | null>(null)
  const [syncSeconds, setSyncSeconds] = useState(5)

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => { fetch() }, [fetch])
  useEffect(() => { setLocalAssets(serverAssets) }, [serverAssets])

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setSearch(searchRaw)
      setPage(1)
    }, 300)
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current) }
  }, [searchRaw])

  useEffect(() => {
    const t = setInterval(() => setSyncSeconds(s => s + 1), 1000)
    return () => clearInterval(t)
  }, [])

  const handleAdd = useCallback((asset: TInventoryAsset) => {
    setLocalAssets(prev => [asset, ...prev])
  }, [])

  const handleDelete = useCallback((id: string) => {
    setLocalAssets(prev => prev.filter(a => a.id !== id))
  }, [])

  const filtered = useMemo(() => {
    let list = localAssets
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        a.tags.some(t => t.toLowerCase().includes(q))
      )
    }
    if (filterStatus !== 'all') list = list.filter(a => a.status === filterStatus)
    if (filterCategory !== 'all') list = list.filter(a => a.category === filterCategory)
    if (sortDir) {
      list = [...list].sort((a, b) =>
        sortDir === 'asc' ? a.storageSize - b.storageSize : b.storageSize - a.storageSize
      )
    }
    return list
  }, [localAssets, search, filterStatus, filterCategory, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  const hasCritical = KPI.criticalAlerts > 0
  const isBottleneck = KPI.queueCapacityPercent >= 70

  return (
    <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 py-6 px-4">

      <div>
        <h1 className="text-h4 font-bold text-font-primary">Inventory</h1>
        <p className="text-label-md font-medium text-font-secondary mt-1">
          Asset management &amp; operational monitoring
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <MetricCard
          label="Total Active Assets"
          value={
            <span className="text-font-primary">
              {KPI.totalActiveAssets.toLocaleString()}
              <span className="text-h5 font-semibold ml-1.5">Items</span>
            </span>
          }
          sub={<span className="text-success">+{KPI.newAssetsThisWeek} New Assets</span>}
          badge={<span className={`${BADGE_BASE} bg-success-light text-success`}>● Growing</span>}
          footer={
            <div className="px-5 pb-4 border-t border-border-primary pt-3">
              <span className="text-label-sm text-font-secondary">Total across all categories</span>
            </div>
          }
        />

        <MetricCard
          label="Open Incidents"
          value={
            <span className={hasCritical ? 'text-error animate-pulse' : 'text-warning'}>
              {KPI.openIncidents}
              <span className="text-h5 font-semibold ml-1.5">Open Issues</span>
            </span>
          }
          sub={
            <span className={hasCritical ? 'text-error' : 'text-warning'}>
              {KPI.criticalAlerts} Critical Alerts
            </span>
          }
          badge={
            hasCritical
              ? <span className={`${BADGE_BASE} bg-error-light text-error-bold`}>Critical</span>
              : <span className={`${BADGE_BASE} bg-warning-light text-warning`}>Warning</span>
          }
          footer={
            <div className="px-5 pb-4 border-t border-border-primary pt-3">
              <span className="text-label-sm text-font-secondary">Requires immediate review</span>
            </div>
          }
        />

        <MetricCard
          label="Processing Queue"
          value={
            <span className="text-font-primary">
              {KPI.processingQueue}
              <span className="text-h5 font-semibold ml-1.5">Files In Queue</span>
            </span>
          }
          sub={<span className="text-font-secondary">Avg. Speed: {KPI.avgProcessingSpeed}m/file</span>}
          footer={
            <div className="px-5 pb-4">
              <div className="h-1 bg-background-secondary w-full">
                <div
                  className={`h-1 transition-all ${isBottleneck ? 'bg-quaternary' : 'bg-primary'}`}
                  style={{ width: `${KPI.queueCapacityPercent}%` }}
                />
              </div>
              <span className="text-label-sm text-font-secondary mt-1 block">
                {KPI.queueCapacityPercent}% capacity used
              </span>
            </div>
          }
        />

        <MetricCard
          label="Resolved Tickets Today"
          value={
            <span className="text-font-primary">
              {KPI.resolvedToday}
              <span className="text-h5 font-semibold ml-1.5">Tickets</span>
            </span>
          }
          sub={<span className="text-success">Efficiency: +{KPI.efficiencyPercent}%</span>}
          badge={
            <span className="text-label-sm text-font-secondary">Synced {syncSeconds}s ago</span>
          }
          footer={
            <div className="px-5 pb-4 border-t border-border-primary pt-3">
              <span className="text-label-sm text-font-secondary">Daily target: 130 tickets</span>
            </div>
          }
        />
      </div>

      {/* Asset Table */}
      <div className="bg-card border border-border-primary">

        <div className="px-5 py-4 border-b border-border-primary flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <h2 className="text-h6 font-semibold text-font-primary">Asset Inventory</h2>
          <div className="flex flex-wrap gap-2 items-center w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-font-secondary text-[14px]">
                🔍
              </span>
              <Input
                value={searchRaw}
                onChange={e => setSearchRaw(e.target.value)}
                placeholder="Search assets…"
                className="pl-8 bg-background-secondary border-border-primary text-font-primary placeholder:text-font-placeholder focus:border-primary text-body-sm w-full sm:w-56"
              />
            </div>

            <Select value={filterStatus} onValueChange={v => { setFilterStatus(v as TInventoryStatus | 'all'); setPage(1) }}>
              <SelectTrigger className="bg-background-secondary border-border-primary text-font-primary text-label-md w-36">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border-primary">
                <SelectItem value="all" className="text-font-primary hover:bg-muted">All Status</SelectItem>
                {ALL_STATUSES.map(s => (
                  <SelectItem key={s} value={s} className="text-font-primary hover:bg-muted">{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={v => { setFilterCategory(v as TInventoryCategory | 'all'); setPage(1) }}>
              <SelectTrigger className="bg-background-secondary border-border-primary text-font-primary text-label-md w-40">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border-primary">
                <SelectItem value="all" className="text-font-primary hover:bg-muted">All Categories</SelectItem>
                {ALL_CATEGORIES.map(c => (
                  <SelectItem key={c} value={c} className="text-font-primary hover:bg-muted">{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              onClick={() => setShowModal(true)}
              className="bg-primary text-font-on-accent px-4 py-2.5 text-body-sm font-semibold hover:bg-primary-bold whitespace-nowrap"
            >
              + Add Asset
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading && (
            <div className="px-5 py-8 text-center text-font-secondary text-label-md">Loading…</div>
          )}
          {error && (
            <div className="px-5 py-8 text-center text-error text-label-md">{error}</div>
          )}
          {!loading && !error && (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-primary">
                  <th className="px-5 py-3 text-left text-label-md font-semibold text-font-secondary">Asset ID</th>
                  <th className="px-5 py-3 text-left text-label-md font-semibold text-font-secondary">Asset Name</th>
                  <th className="px-5 py-3 text-left text-label-md font-semibold text-font-secondary">Category</th>
                  <th
                    className="px-5 py-3 text-right text-label-md font-semibold text-font-secondary cursor-pointer select-none hover:text-primary transition-colors"
                    onClick={() => setSortDir(d => d === 'asc' ? 'desc' : d === 'desc' ? null : 'asc')}
                  >
                    Storage Size {sortDir === 'asc' ? '↑' : sortDir === 'desc' ? '↓' : '⇅'}
                  </th>
                  <th className="px-5 py-3 text-left text-label-md font-semibold text-font-secondary">Status</th>
                  <th className="px-5 py-3 text-right text-label-md font-semibold text-font-secondary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-font-secondary text-label-md">
                      No assets found.
                    </td>
                  </tr>
                )}
                {paginated.map(asset => (
                  <tr
                    key={asset.id}
                    className="border-b border-border-primary hover:bg-muted transition-colors"
                  >
                    <td className="px-5 py-3">
                      <CopyableId id={asset.id} />
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-body-md font-medium text-font-primary" title={asset.tags.join(', ')}>
                        {asset.name}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`${BADGE_BASE} ${CATEGORY_CLASSES[asset.category]}`}>
                        {asset.category}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-body-lg font-regular text-font-primary tabular-nums">
                      {formatSize(asset.storageSize)}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`${BADGE_BASE} ${STATUS_CLASSES[asset.status]}`}>
                        {asset.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        <button className="text-label-md font-medium text-primary hover:text-primary-bold transition-colors px-2 py-1">
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(asset.id)}
                          className="text-label-md font-medium text-error hover:text-error-bold transition-colors px-2 py-1"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {!loading && !error && (
          <div className="px-5 py-4 border-t border-border-primary flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-label-md text-font-secondary">Show</span>
              <Select value={String(pageSize)} onValueChange={v => { setPageSize(Number(v)); setPage(1) }}>
                <SelectTrigger className="bg-background-secondary border-border-primary text-font-primary text-label-md w-20 h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border-primary">
                  {PAGE_SIZE_OPTIONS.map(n => (
                    <SelectItem key={n} value={String(n)} className="text-font-primary hover:bg-muted">{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-label-md text-font-secondary">rows</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-1 border border-border-primary text-label-md text-font-secondary hover:text-font-primary hover:border-primary disabled:opacity-30 transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .reduce<(number | '...')[]>((acc, p, i, arr) => {
                  if (i > 0 && (p as number) - (arr[i - 1] as number) > 1) acc.push('...')
                  acc.push(p)
                  return acc
                }, [])
                .map((p, i) =>
                  p === '...'
                    ? <span key={`ellipsis-${i}`} className="px-2 text-font-secondary text-label-md">…</span>
                    : (
                      <button
                        key={p}
                        onClick={() => setPage(p as number)}
                        className={`px-3 py-1 border text-label-md transition-colors ${
                          page === p
                            ? 'border-primary bg-primary text-font-on-accent font-semibold'
                            : 'border-border-primary text-font-secondary hover:text-font-primary hover:border-primary'
                        }`}
                      >
                        {p}
                      </button>
                    )
                )}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-1 border border-border-primary text-label-md text-font-secondary hover:text-font-primary hover:border-primary disabled:opacity-30 transition-colors"
              >
                Next
              </button>
            </div>

            <span className="text-label-md text-font-secondary">
              {filtered.length} total — page {page} / {totalPages}
            </span>
          </div>
        )}
      </div>

      <AddAssetModal
        open={showModal}
        onClose={() => setShowModal(false)}
        onAdd={handleAdd}
      />
    </div>
  )
}
