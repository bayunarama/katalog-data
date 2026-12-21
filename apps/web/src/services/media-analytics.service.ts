import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type { TMediaAnalytics } from '@/types/media-analytics'

interface MediaAnalyticsEnvelope {
  metaData: { status: boolean; title: string; session: string; updatedAt: string }
  data: TMediaAnalytics
}

export const mediaAnalyticsService = {
  get: () => mockRequest<MediaAnalyticsEnvelope>(MOCK_ENDPOINTS.MEDIA_ANALYTICS),
}
