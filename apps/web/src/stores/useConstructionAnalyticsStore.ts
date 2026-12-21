import { create } from 'zustand'
import { constructionAnalyticsService } from '@/services/construction-analytics.service'
import type { TConstructionAnalyticsData } from '@/types/construction-analytics'

interface ConstructionAnalyticsState {
  data: TConstructionAnalyticsData | null
  loading: boolean
  error: string | null
  fetch: () => Promise<void>
}

export const useConstructionAnalyticsStore = create<ConstructionAnalyticsState>((set) => ({
  data: null,
  loading: false,
  error: null,

  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await constructionAnalyticsService.getData()
      set({ data: res.data })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },
}))
