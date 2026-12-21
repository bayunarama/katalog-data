// Mapbox GL marker elements use inline styles — CSS variables are not resolved there.
// Values match the tactical dark theme tokens from variable.css.
export type MarkerStatus = 'critical' | 'alert' | 'normal' | 'info' | 'offline'

export type TMarkerStyle = {
  color: string
  size: string
  pulse: boolean
}

export const MARKER_STYLES: Record<MarkerStatus, TMarkerStyle> = {
  critical: { color: '#E03535', size: '28px', pulse: true },
  alert:    { color: '#D4A812', size: '24px', pulse: true },
  normal:   { color: '#2ECC71', size: '22px', pulse: false },
  info:     { color: '#2EB3E8', size: '22px', pulse: false },
  offline:  { color: '#6b7280', size: '20px', pulse: false },
}
