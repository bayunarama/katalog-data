import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type { TMaritimeFleetPayload } from '@/types/maritime-fleet'

interface MaritimeFleetResponse {
  metaData: { status: boolean; title: string; totalVessels: number }
  data: TMaritimeFleetPayload
}

export const maritimeFleetService = {
  getData: () => mockRequest<MaritimeFleetResponse>(MOCK_ENDPOINTS.MARITIME_FLEET),
}
