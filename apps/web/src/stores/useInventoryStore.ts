import { create } from 'zustand'
import { inventoryService } from '@/services/inventory.service'
import type { TInventoryAsset } from '@/types/inventory'

interface InventoryState {
  assets: TInventoryAsset[]
  loading: boolean
  error: string | null
  fetch: () => Promise<void>
}

export const useInventoryStore = create<InventoryState>((set) => ({
  assets: [],
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null })
    try {
      const res = await inventoryService.getAssets()
      set({ assets: res.data })
    } catch (e) {
      set({ error: (e as Error).message })
    } finally {
      set({ loading: false })
    }
  },
}))
