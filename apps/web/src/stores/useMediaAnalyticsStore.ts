import { create } from 'zustand'
import { mediaAnalyticsService } from '@/services/media-analytics.service'
import type { TMediaAnalytics } from '@/types/media-analytics'

interface MediaAnalyticsState {
  data: TMediaAnalytics | null
  loading: boolean
  error: string | null
  fetch: () => Promise<void>
}

export const useMediaAnalyticsStore = create<MediaAnalyticsState>((set) => ({
  data: null,
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await mediaAnalyticsService.get()
      set({ data: res.data })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },
}))
