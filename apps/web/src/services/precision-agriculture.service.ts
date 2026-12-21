import { mockRequest } from './mock.service'
import { MOCK_ENDPOINTS } from './mock-endpoints'
import type {
  TZone,
  TSoilSensor,
  TMachine,
  TPestAlert,
  TMicroClimate,
  TAgricultureOverview,
} from '@/types/precision-agriculture'

interface TAgricultureResponse {
  metaData: TAgricultureOverview & { status: boolean; title: string }
  data: {
    zones: TZone[]
    soilSensors: TSoilSensor[]
    machines: TMachine[]
    pestAlerts: TPestAlert[]
    microClimates: TMicroClimate[]
  }
}

export const agricultureService = {
  getAll: () => mockRequest<TAgricultureResponse>(MOCK_ENDPOINTS.PRECISION_AGRICULTURE),
}
