import mockClient from './mock-client'

export function mockRequest<T>(path: string): Promise<T> {
  return mockClient.get<T>(path)
}
