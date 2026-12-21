import { create } from 'zustand'

export type AgriMapStyle = 'satellite' | 'satellite-streets' | 'dark' | 'outdoors'

export interface TMapHoverState {
  type: 'marker' | 'layer'
  id: string
  lngLat: [number, number]
  data: Record<string, unknown>
}

export interface TMapClickState {
  type: 'marker' | 'layer'
  id: string
  lngLat?: [number, number]
  data: Record<string, unknown>
}

interface AgriMapStore {
  activeStyle: AgriMapStyle
  setActiveStyle: (style: AgriMapStyle) => void

  layerPanelOpen: boolean
  toggleLayerPanel: () => void

  sidebarOpen: boolean
  toggleSidebar: () => void

  hoveredFeature: TMapHoverState | null
  setHoveredFeature: (f: TMapHoverState | null) => void

  clickedFeature: TMapClickState | null
  openModal: (f: TMapClickState) => void
  closeModal: () => void

  zoomTarget: { lngLat: [number, number]; zoom?: number } | null
  setZoomTarget: (t: { lngLat: [number, number]; zoom?: number } | null) => void
}

export const useAgriMapStore = create<AgriMapStore>((set) => ({
  activeStyle: 'satellite-streets',
  setActiveStyle: (style) => set({ activeStyle: style }),

  layerPanelOpen: true,
  toggleLayerPanel: () => set((s) => ({ layerPanelOpen: !s.layerPanelOpen })),

  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  hoveredFeature: null,
  setHoveredFeature: (f) => set({ hoveredFeature: f }),

  clickedFeature: null,
  openModal: (f) => set({ clickedFeature: f }),
  closeModal: () => set({ clickedFeature: null }),

  zoomTarget: null,
  setZoomTarget: (t) => set({ zoomTarget: t }),
}))
