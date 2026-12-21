import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type { TInfraHealthResponse } from '@/types/infra-health'

export const infraHealthService = {
  get: () => mockRequest<TInfraHealthResponse>(MOCK_ENDPOINTS.INFRA_HEALTH),
}
