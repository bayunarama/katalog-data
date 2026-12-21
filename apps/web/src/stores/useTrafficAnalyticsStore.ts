import { create } from 'zustand'
import { trafficAnalyticsService } from '@/services/traffic-analytics.service'
import type { TTrafficAnalyticsData } from '@/types/traffic-analytics'

interface TrafficAnalyticsState {
  data: TTrafficAnalyticsData | null
  lastUpdated: string | null
  loading: boolean
  error: string | null
  fetch: () => Promise<void>
}

export const useTrafficAnalyticsStore = create<TrafficAnalyticsState>((set) => ({
  data: null,
  lastUpdated: null,
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await trafficAnalyticsService.getAll()
      set({ data: res.data, lastUpdated: res.metaData.lastUpdated })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },
}))
