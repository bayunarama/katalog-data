const env = {
  map: {
    mapboxToken: process.env.REACT_MAPBOX_TOKEN ?? '',
  },
} as const

export default env
