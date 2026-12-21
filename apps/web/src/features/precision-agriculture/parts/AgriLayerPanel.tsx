import PerfectScrollbar from 'react-perfect-scrollbar'
import { useAgriMapStore } from '@/features/precision-agriculture/stores/useAgriMapStore'
import { useAgriLayerStore } from '@/features/precision-agriculture/stores/useAgriLayerStore'
import type { AgriLayerId } from '@/features/precision-agriculture/stores/useAgriLayerStore'
import {
  AGRI_LAYERS_BY_GROUP,
  AGRI_GROUP_ORDER,
  AGRI_GROUP_CONFIG,
} from '@/features/precision-agriculture/config/layers.config'

export function AgriLayerPanel() {
  const layerPanelOpen = useAgriMapStore((s) => s.layerPanelOpen)
  const toggleLayerPanel = useAgriMapStore((s) => s.toggleLayerPanel)
  const layers = useAgriLayerStore((s) => s.layers)
  const { toggleLayer } = useAgriLayerStore()

  return (
    <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
      {/* Toggle button */}
      <button
        onClick={toggleLayerPanel}
        className="flex items-center justify-center w-8 h-8 bg-card border border-border-primary text-font-secondary hover:text-font-primary transition-colors"
        title={layerPanelOpen ? 'Sembunyikan Layer' : 'Tampilkan Layer'}
      >
        <i className={`ph ph-${layerPanelOpen ? 'caret-left' : 'stack'} text-sm`} />
      </button>

      {layerPanelOpen && (
        <div className="w-52 bg-card border border-border-primary flex flex-col max-h-[calc(100vh-120px)]">
          <div className="px-3 py-2 border-b border-border-primary flex items-center gap-2 flex-shrink-0">
            <i className="ph ph-layers text-xs text-font-secondary" />
            <span className="text-label-sm font-semibold text-font-primary">Layer Peta</span>
          </div>

          <PerfectScrollbar>
          {AGRI_GROUP_ORDER.map((group) => {
            const items = AGRI_LAYERS_BY_GROUP[group]
            if (!items?.length) return null
            const cfg = AGRI_GROUP_CONFIG[group]

            return (
              <div key={group} className="border-b border-border-primary last:border-b-0">
                {/* Group header */}
                <div className="flex items-center gap-2 px-3 py-2">
                  <i className={`ph ph-${cfg.icon} text-xs text-font-secondary`} />
                  <span className="text-label-sm font-semibold text-font-secondary uppercase tracking-wider flex-1">
                    {cfg.label}
                  </span>
                </div>

                {/* Layer items */}
                {items.map((layer) => (
                  <div key={layer.id}>
                    <label className="flex items-center gap-2 px-3 py-1.5 cursor-pointer hover:bg-background-primary transition-colors">
                      <input
                        type="checkbox"
                        checked={layers[layer.id as AgriLayerId] ?? false}
                        onChange={() => toggleLayer(layer.id as AgriLayerId)}
                        className="w-3.5 h-3.5 rounded-none accent-primary"
                      />
                      <i className={`ph ph-${layer.icon} text-xs text-font-secondary`} />
                      <span className="text-label-sm text-font-primary flex-1">{layer.label}</span>
                    </label>

                    {/* Legend */}
                    {layer.legend && layers[layer.id as AgriLayerId] && (
                      <div className="px-3 pb-2 flex flex-col gap-1">
                        {layer.legend.items.map((item) => (
                          <div key={item.label} className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 flex-shrink-0"
                              style={{ background: item.color }}
                            />
                            <span className="text-label-sm text-font-secondary">{item.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )
          })}
          </PerfectScrollbar>
        </div>
      )}
    </div>
  )
}
