import { create } from 'zustand'
import { infraHealthService } from '@/services/infra-health.service'
import type { TInfraHealthData } from '@/types/infra-health'

interface InfraHealthState {
  data: TInfraHealthData | null
  loading: boolean
  error: string | null
  fetch: () => Promise<void>
}

export const useInfraHealthStore = create<InfraHealthState>((set) => ({
  data: null,
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await infraHealthService.get()
      set({ data: res.data })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },
}))
