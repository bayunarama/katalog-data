import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type { TTrafficAnalyticsResponse } from '@/types/traffic-analytics'

export const trafficAnalyticsService = {
  getAll: () => mockRequest<TTrafficAnalyticsResponse>(MOCK_ENDPOINTS.TRAFFIC_ANALYTICS),
}
