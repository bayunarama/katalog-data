import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type { TConstructionAnalyticsPayload } from '@/types/construction-analytics'

export const constructionAnalyticsService = {
  getData: () => mockRequest<TConstructionAnalyticsPayload>(MOCK_ENDPOINTS.CONSTRUCTION_ANALYTICS),
}
