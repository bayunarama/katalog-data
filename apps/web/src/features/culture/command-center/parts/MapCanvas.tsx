import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import styled from 'styled-components'
import 'mapbox-gl/dist/mapbox-gl.css'

import { Button } from '@/components/ui/button'
import env from '@/types/env'
import { CULTURAL_MARKERS } from '../config/command-center.config'
import type { TMapMarker } from '../types/command-center.types'

type MapCanvasProps = {
  activeLayers: string[]
  query: string
}

const TONE_CLASSES = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  quaternary: 'text-quaternary',
  quinary: 'text-quinary',
  error: 'text-error',
  success: 'text-success',
}

export function MapCanvas({ activeLayers, query }: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const [mapReady, setMapReady] = useState(false)
  const [markerPositions, setMarkerPositions] = useState<Record<string, { x: number; y: number }>>({})
  const [selectedMarker, setSelectedMarker] = useState<TMapMarker | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current || !env.map.mapboxToken) return

    mapboxgl.accessToken = env.map.mapboxToken
    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: [117.4, -2.2],
      zoom: 3.8,
      minZoom: 2.7,
      maxZoom: 12,
      preserveDrawingBuffer: true,
      attributionControl: false,
    })

    const syncMarkerPositions = () => {
      setMarkerPositions(
        Object.fromEntries(
          CULTURAL_MARKERS.map((marker) => {
            const point = map.project([marker.longitude, marker.latitude])
            return [marker.id, { x: point.x, y: point.y }]
          }),
        ),
      )
    }

    map.on('load', () => {
      syncMarkerPositions()
      setMapReady(true)
    })
    map.on('move', syncMarkerPositions)
    map.on('resize', syncMarkerPositions)
    map.addControl(new mapboxgl.AttributionControl({ compact: true }), 'bottom-right')
    mapRef.current = map

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  const visibleMarkers = CULTURAL_MARKERS.filter((marker) => {
    const matchesLayer = activeLayers.includes(marker.layerId)
    const matchesQuery = `${marker.label} ${marker.location}`.toLowerCase().includes(query.toLowerCase())
    return matchesLayer && matchesQuery
  })

  function moveTo(marker: TMapMarker) {
    setSelectedMarker(marker)
    mapRef.current?.flyTo({ center: [marker.longitude, marker.latitude], zoom: 7, duration: 900 })
  }

  function zoom(delta: number) {
    const map = mapRef.current
    if (!map) return
    map.easeTo({ zoom: map.getZoom() + delta, duration: 280 })
  }

  function resetView() {
    setSelectedMarker(null)
    mapRef.current?.flyTo({ center: [117.4, -2.2], zoom: 3.8, duration: 900 })
  }

  return (
    <MapFrame>
      <MapSurface ref={containerRef} aria-label="Peta persebaran budaya Indonesia" />

      <div className="pointer-events-none absolute inset-0 bg-background-primary opacity-20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background-primary to-transparent" aria-hidden="true" />

      <div className="absolute left-3 top-3 z-10 flex max-w-lg items-center border border-border-primary bg-card lg:left-80 lg:ml-6">
        <i className="ph ph-magnifying-glass ml-3 text-font-secondary" aria-hidden="true" />
        <span className="px-3 py-2.5 text-label-md text-font-secondary">
          {query ? `Hasil pemantauan untuk “${query}”` : 'Cari situs, event, atau wilayah dari panel layer'}
        </span>
      </div>

      <div className="absolute bottom-4 left-3 z-10 flex items-center border border-border-primary bg-card lg:left-80 lg:ml-6">
        <span className="border-r border-border-primary px-3 py-2 text-label-sm font-semibold text-font-primary">
          {visibleMarkers.length} TITIK AKTIF
        </span>
        <span className="flex items-center gap-1.5 px-3 py-2 text-label-sm text-success">
          <span className="size-1.5 bg-success" aria-hidden="true" /> DATA TERVERIFIKASI
        </span>
      </div>

      <div className="absolute right-3 top-3 z-10 flex flex-col border border-border-primary bg-card xl:right-96">
        <Button type="button" variant="ghost" size="icon" onClick={() => zoom(1)} aria-label="Perbesar peta">
          <i className="ph ph-plus" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => zoom(-1)} aria-label="Perkecil peta" className="border-y border-border-primary">
          <i className="ph ph-minus" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={resetView} aria-label="Kembali ke tampilan Indonesia">
          <i className="ph ph-crosshair" aria-hidden="true" />
        </Button>
      </div>

      {mapReady && visibleMarkers.map((marker) => {
        const position = markerPositions[marker.id]
        if (!position) return null

        return (
        <MarkerButton
          key={marker.id}
          type="button"
          variant="ghost"
          size="icon"
          $x={position.x}
          $y={position.y}
          className={`z-10 h-16 w-16 p-0 ${TONE_CLASSES[marker.tone]}`}
          onClick={() => moveTo(marker)}
          aria-label={`${marker.label}, ${marker.value} data, ${marker.location}`}
        >
          <span className="relative z-10 flex flex-col items-center gap-0.5 text-font-on-accent">
            <i className={`ph-fill ph-${marker.icon} text-h5`} aria-hidden="true" />
            <strong className="text-label-sm font-bold leading-none tabular-nums">{marker.value}</strong>
          </span>
        </MarkerButton>
        )
      })}

      {selectedMarker ? (
        <div className="absolute bottom-16 left-3 z-20 w-72 border border-primary bg-card lg:left-80 lg:ml-6">
          <div className="flex items-start justify-between border-b border-border-primary px-4 py-3">
            <div>
              <p className="text-label-sm font-semibold text-primary">DETAIL TITIK BUDAYA</p>
              <h3 className="mt-1 text-label-md font-bold text-font-primary">{selectedMarker.label}</h3>
            </div>
            <Button type="button" variant="ghost" size="icon" onClick={() => setSelectedMarker(null)} aria-label="Tutup detail lokasi">
              <i className="ph ph-x" aria-hidden="true" />
            </Button>
          </div>
          <div className="flex items-start gap-2 px-4 py-3 text-body-sm text-font-secondary">
            <i className="ph ph-map-pin text-primary" aria-hidden="true" />
            <span>{selectedMarker.location} · {selectedMarker.value} data terpantau</span>
          </div>
        </div>
      ) : null}

      {!env.map.mapboxToken ? (
        <div className="absolute inset-0 z-20 grid place-items-center bg-background-primary">
          <div className="border border-warning bg-warning-light p-4 text-center text-warning">
            <i className="ph ph-map-trifold text-h4" aria-hidden="true" />
            <p className="mt-2 text-label-md font-semibold">Token Mapbox belum tersedia</p>
          </div>
        </div>
      ) : null}

      {env.map.mapboxToken && !mapReady ? (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 border border-border-primary bg-card px-4 py-3">
          <p className="flex items-center gap-2 text-label-md text-font-secondary">
            <span className="size-2 animate-pulse bg-primary" aria-hidden="true" /> Memuat peta operasional…
          </p>
        </div>
      ) : null}
    </MapFrame>
  )
}

const MapFrame = styled.section`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: var(--bg-primary);

  .mapboxgl-ctrl-attrib {
    background: var(--card);
    color: var(--text-color-secondary);
    font-family: var(--font-sans);
  }
`

const MapSurface = styled.div`
  width: 100%;
  height: 100%;
`

const MarkerButton = styled(Button)<{ $x: number; $y: number }>`
  position: absolute;
  left: ${(props) => props.$x}px;
  top: ${(props) => props.$y}px;
  transform: translate(-50%, -100%);
  border: 0;
  background-color: transparent;
  transition: transform 180ms ease, filter 180ms ease;

  &::before {
    position: absolute;
    inset: 9px;
    content: '';
    transform: rotate(-45deg);
    border: 2px solid var(--text-color-primary);
    border-radius: 50% 50% 50% 0;
    background-color: currentColor;
  }

  > span {
    transform: translateY(-2px);
  }

  &:hover,
  &:focus-visible {
    transform: translate(-50%, -100%) scale(1.1);
    background-color: transparent;
    filter: brightness(1.08);
  }
`
