import { create } from 'zustand'
import { agricultureService } from '@/services/precision-agriculture.service'
import type {
  TZone,
  TSoilSensor,
  TMachine,
  TPestAlert,
  TMicroClimate,
  TAgricultureOverview,
} from '@/types/precision-agriculture'

interface AgricultureState {
  overview: TAgricultureOverview | null
  zones: TZone[]
  soilSensors: TSoilSensor[]
  machines: TMachine[]
  pestAlerts: TPestAlert[]
  microClimates: TMicroClimate[]
  selectedZoneId: string | null
  loading: boolean
  error: string | null
  fetch: () => Promise<void>
  selectZone: (id: string | null) => void
}

export const useAgricultureStore = create<AgricultureState>((set) => ({
  overview: null,
  zones: [],
  soilSensors: [],
  machines: [],
  pestAlerts: [],
  microClimates: [],
  selectedZoneId: null,
  loading: false,
  error: null,

  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await agricultureService.getAll()
      set({
        overview: {
          totalAreaHa: res.metaData.totalAreaHa,
          waterStressAreaPct: res.metaData.waterStressAreaPct,
          avgNdviScore: res.metaData.avgNdviScore,
          activeAlerts: res.metaData.activeAlerts,
          activeMachines: res.metaData.activeMachines,
        },
        zones: res.data.zones,
        soilSensors: res.data.soilSensors,
        machines: res.data.machines,
        pestAlerts: res.data.pestAlerts,
        microClimates: res.data.microClimates,
      })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },

  selectZone: (id) => set({ selectedZoneId: id }),
}))
