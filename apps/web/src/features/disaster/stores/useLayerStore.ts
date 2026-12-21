import { create } from 'zustand'
import { DEFAULT_LAYER_VISIBILITY } from '../config/layers.config'
import type { LayerId } from '../types/disaster.types'

type TLayerStore = {
  layers: Record<LayerId, boolean>
  layerOpacity: Partial<Record<LayerId, number>>
  toggleLayer: (id: LayerId) => void
  setLayer: (id: LayerId, visible: boolean) => void
  toggleGroup: (ids: LayerId[]) => void
  setLayerOpacity: (id: LayerId, opacity: number) => void
  resetLayers: () => void
  layerFilters: Partial<Record<LayerId, unknown[]>>
  setLayerFilter: (id: LayerId, filter: unknown[] | null) => void
}

export const useDisasterLayerStore = create<TLayerStore>((set) => ({
  layers: { ...DEFAULT_LAYER_VISIBILITY },
  layerOpacity: {},
  layerFilters: {},

  toggleLayer: (id) =>
    set((s) => ({ layers: { ...s.layers, [id]: !s.layers[id] } })),

  setLayer: (id, visible) =>
    set((s) => ({ layers: { ...s.layers, [id]: visible } })),

  toggleGroup: (ids) =>
    set((s) => {
      const anyVisible = ids.some((id) => s.layers[id])
      const next = { ...s.layers }
      ids.forEach((id) => { next[id] = !anyVisible })
      return { layers: next }
    }),

  setLayerOpacity: (id, opacity) =>
    set((s) => ({ layerOpacity: { ...s.layerOpacity, [id]: opacity } })),

  resetLayers: () =>
    set({ layers: { ...DEFAULT_LAYER_VISIBILITY } }),

  setLayerFilter: (id, filter) =>
    set((s) => ({
      layerFilters: { ...s.layerFilters, [id]: filter ?? undefined },
    })),
}))
