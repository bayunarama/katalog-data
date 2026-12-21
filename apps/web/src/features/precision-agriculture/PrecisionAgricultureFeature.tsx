import { useEffect } from 'react'
import { useAgricultureStore } from '@/stores/useAgricultureStore'
import { AgriMapBridge } from './parts/AgriMapBridge'
import { AgriLayerPanel } from './parts/AgriLayerPanel'
import { AgriHoverPopup } from './parts/AgriHoverPopup'
import { AgriMapModal } from './parts/AgriMapModal'
import { AgriFloatingWidgets } from './parts/AgriFloatingWidgets'
import { AgriSidebar } from './parts/AgriSidebar'

export function PrecisionAgricultureFeature() {
  const { fetch, loading, error } = useAgricultureStore()

  useEffect(() => {
    fetch()
  }, [fetch])

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary-base border-t-transparent rounded-full animate-spin" />
          <span className="text-label-md text-font-secondary">Memuat data lapangan…</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <i className="ph ph-warning-circle text-3xl text-error-base" />
          <span className="text-body-lg text-font-secondary">{error}</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full overflow-hidden">
      <div className="relative flex-1 min-w-0 min-h-0">
        <AgriMapBridge />
        <AgriLayerPanel />
        <AgriFloatingWidgets />
        <AgriHoverPopup />
      </div>
      <div className="relative flex-shrink-0">
        <AgriSidebar />
      </div>
      <AgriMapModal />
    </div>
  )
}
