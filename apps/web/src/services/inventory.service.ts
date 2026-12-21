import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type { TInventoryResponse } from '@/types/inventory'

export const inventoryService = {
  getAssets: () => mockRequest<TInventoryResponse>(MOCK_ENDPOINTS.INVENTORY),
}
