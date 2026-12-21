// Mapbox GL does not support CSS variables in paint properties — use hex literals only.
// Values match the tactical dark theme tokens from variable.css.
export const LAYER_PAINT = {
  dangerZoneCritical: {
    type: 'fill' as const,
    paint: {
      'fill-color': '#E03535',
      'fill-opacity': 0.22,
      'fill-outline-color': '#E03535',
    },
  },
  dangerZoneAlert: {
    type: 'fill' as const,
    paint: {
      'fill-color': '#D4A812',
      'fill-opacity': 0.18,
      'fill-outline-color': '#D4A812',
    },
  },
  evacuationRoute: {
    type: 'line' as const,
    paint: {
      'line-color': '#2ECC71',
      'line-width': 3,
      'line-opacity': 0.9,
      'line-dasharray': [2, 1],
    },
  },
  evacuationRouteBlocked: {
    type: 'line' as const,
    paint: {
      'line-color': '#E03535',
      'line-width': 3,
      'line-opacity': 0.8,
      'line-dasharray': [1, 1],
    },
  },
  shelterPoint: {
    type: 'circle' as const,
    paint: {
      'circle-color': '#2EB3E8',
      'circle-radius': 8,
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff',
      'circle-opacity': 0.9,
    },
  },
  affectedArea: {
    type: 'fill' as const,
    paint: {
      'fill-color': '#B8900F',
      'fill-opacity': 0.12,
    },
  },
  floodDepth: {
    type: 'fill' as const,
    paint: {
      'fill-color': [
        'interpolate',
        ['linear'],
        ['get', 'depth_m'],
        0, 'rgba(173,216,230,0.2)',
        1, 'rgba(30,144,255,0.4)',
        3, 'rgba(0,0,205,0.6)',
      ],
      'fill-opacity': 0.7,
    },
  },
} as const
