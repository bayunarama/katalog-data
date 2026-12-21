import { create } from 'zustand'

export type AgriLayerId =
  | 'NDVI_FILL'
  | 'SOIL_SENSOR_CIRCLE'
  | 'MACHINE_MARKER'
  | 'MICRO_CLIMATE_FILL'
  | 'PEST_ALERT_CIRCLE'
  | 'MACHINE_ROUTE'

export const DEFAULT_LAYER_VISIBILITY: Record<AgriLayerId, boolean> = {
  NDVI_FILL: true,
  SOIL_SENSOR_CIRCLE: true,
  MACHINE_MARKER: true,
  MICRO_CLIMATE_FILL: false,
  PEST_ALERT_CIRCLE: true,
  MACHINE_ROUTE: true,
}

interface AgriLayerStore {
  layers: Record<AgriLayerId, boolean>
  toggleLayer: (id: AgriLayerId) => void
  setLayer: (id: AgriLayerId, visible: boolean) => void
  resetLayers: () => void
}

export const useAgriLayerStore = create<AgriLayerStore>((set) => ({
  layers: { ...DEFAULT_LAYER_VISIBILITY },

  toggleLayer: (id) =>
    set((s) => ({ layers: { ...s.layers, [id]: !s.layers[id] } })),

  setLayer: (id, visible) =>
    set((s) => ({ layers: { ...s.layers, [id]: visible } })),

  resetLayers: () => set({ layers: { ...DEFAULT_LAYER_VISIBILITY } }),
}))
