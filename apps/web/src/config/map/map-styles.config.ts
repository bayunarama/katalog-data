export type MapStyleKey = 'dark' | 'light' | 'satellite' | 'satellite-streets' | 'streets'

export const MAP_STYLE_OPTIONS: Record<MapStyleKey, string> = {
  dark: 'mapbox://styles/mapbox/dark-v11',
  light: 'mapbox://styles/mapbox/light-v11',
  satellite: 'mapbox://styles/mapbox/satellite-v9',
  'satellite-streets': 'mapbox://styles/mapbox/satellite-streets-v12',
  streets: 'mapbox://styles/mapbox/streets-v12',
}

export const THEME_TO_MAP_STYLE: Record<'dark' | 'light', MapStyleKey> = {
  dark: 'dark',
  light: 'satellite-streets',
}

export const MAP_STYLE_TO_THEME: Partial<Record<MapStyleKey, 'dark' | 'light'>> = {
  dark: 'dark',
  light: 'light',
}
