const mockClient = {
  get: async <T>(path: string): Promise<T> => {
    const res = await fetch(`/data/${path}`)
    if (!res.ok) throw new Error(`Failed to load mock data: ${path}`)
    return res.json()
  },
}

export default mockClient
