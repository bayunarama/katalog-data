export type TLayerTone = 'primary' | 'secondary' | 'tertiary' | 'quaternary' | 'quinary' | 'error' | 'success'

export type TLayer = {
  id: string
  label: string
  icon: string
  count: number
  tone: TLayerTone
}

export type TMapMarker = {
  id: string
  layerId: string
  label: string
  location: string
  icon: string
  tone: TLayerTone
  value: number
  longitude: number
  latitude: number
  left: number
  top: number
}

export type TCulturalEvent = {
  id: string
  rank: number
  score: number
  title: string
  category: string
  source: string
  location: string
  date: string
  urgency?: 'critical' | 'watch'
}

export type TNewsItem = {
  id: string
  severity: 'critical' | 'watch'
  title: string
  source: string
}
