import { create } from 'zustand'
import { maritimeFleetService } from '@/services/maritime-fleet.service'
import type { TMaritimeFleetPayload, VesselType } from '@/types/maritime-fleet'

export type MapLayerId = 'weather' | 'routes' | 'chokepoints' | 'geofence'

interface MaritimeFleetState {
  data: TMaritimeFleetPayload | null
  loading: boolean
  error: string | null
  activeVesselFilter: VesselType | 'all'
  sidebarOpen: boolean
  drawerOpen: boolean
  fuelOptEnabled: boolean
  focusedVessel: string | null
  activeLayers: Record<MapLayerId, boolean>
  fetch: () => Promise<void>
  setVesselFilter: (filter: VesselType | 'all') => void
  toggleSidebar: () => void
  toggleDrawer: () => void
  toggleFuelOpt: () => void
  setFocusedVessel: (name: string | null) => void
  toggleLayer: (layer: MapLayerId) => void
}

export const useMaritimeFleetStore = create<MaritimeFleetState>((set) => ({
  data: null,
  loading: false,
  error: null,
  activeVesselFilter: 'all',
  sidebarOpen: true,
  drawerOpen: false,
  fuelOptEnabled: false,
  focusedVessel: null,
  activeLayers: { weather: true, routes: true, chokepoints: true, geofence: true },

  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await maritimeFleetService.getData()
      set({ data: res.data })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },

  setVesselFilter: (filter) => set({ activeVesselFilter: filter }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleDrawer: () => set((s) => ({ drawerOpen: !s.drawerOpen })),
  toggleFuelOpt: () => set((s) => ({ fuelOptEnabled: !s.fuelOptEnabled })),
  setFocusedVessel: (name) => set({ focusedVessel: name }),
  toggleLayer: (layer) =>
    set((s) => ({ activeLayers: { ...s.activeLayers, [layer]: !s.activeLayers[layer] } })),
}))
