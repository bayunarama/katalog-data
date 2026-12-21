import { create } from 'zustand'
import type { MapStyleKey } from '@/config/map/map-styles.config'

export type TMapHoverState = {
  type: 'layer' | 'marker'
  id: string
  lngLat: [number, number]
  data: Record<string, unknown>
}

export type TMapClickState = {
  type: 'layer' | 'marker'
  id: string
  layerId?: string
  modalComponent?: string
  lngLat?: [number, number]
  data: Record<string, unknown>
}

function getInitialMapStyle(): MapStyleKey {
  const isDark =
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  return isDark ? 'dark' : 'satellite-streets'
}

type TMapStore = {
  activeStyle: MapStyleKey
  setActiveStyle: (key: MapStyleKey) => void

  layerPanelOpen: boolean
  toggleLayerPanel: () => void

  hoveredFeature: TMapHoverState | null
  setHoveredFeature: (state: TMapHoverState | null) => void

  clickedFeature: TMapClickState | null
  openModal: (state: TMapClickState) => void
  closeModal: () => void

  zoomTarget: { lngLat: [number, number]; zoom?: number } | null
  setZoomTarget: (target: { lngLat: [number, number]; zoom?: number } | null) => void

  timeSliderValue: number
  setTimeSliderValue: (v: number) => void
}

export const useDisasterMapStore = create<TMapStore>((set) => ({
  activeStyle: getInitialMapStyle(),
  setActiveStyle: (key) => set({ activeStyle: key }),

  layerPanelOpen: true,
  toggleLayerPanel: () => set((s) => ({ layerPanelOpen: !s.layerPanelOpen })),

  hoveredFeature: null,
  setHoveredFeature: (state) => set({ hoveredFeature: state }),

  clickedFeature: null,
  openModal: (state) => set({ clickedFeature: state }),
  closeModal: () => set({ clickedFeature: null }),

  zoomTarget: null,
  setZoomTarget: (target) => set({ zoomTarget: target }),

  timeSliderValue: 100,
  setTimeSliderValue: (v) => set({ timeSliderValue: v }),
}))
