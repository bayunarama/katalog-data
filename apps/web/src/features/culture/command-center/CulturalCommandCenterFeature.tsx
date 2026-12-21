import { useState } from 'react'
import styled from 'styled-components'

import { cn } from '@/utils/cn'
import { CULTURAL_LAYERS } from './config/command-center.config'
import { ActivityPanel } from './parts/ActivityPanel'
import { CommandHeader } from './parts/CommandHeader'
import { LayerPanel } from './parts/LayerPanel'
import { LayerDetailDialog } from './parts/LayerDetailDialog'
import { MapCanvas } from './parts/MapCanvas'
import { NewsTicker } from './parts/NewsTicker'
import type { TLayer } from './types/command-center.types'

function blobToDataUrl(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

async function inlineCssAssets(css: string, baseUrl: string) {
  const assetPattern = /url\((['"]?)(?!data:|blob:|#)(.*?)\1\)/g
  const matches = Array.from(css.matchAll(assetPattern))
  let inlinedCss = css

  await Promise.all(
    matches.map(async (match) => {
      try {
        const assetUrl = new URL(match[2], baseUrl).href
        const response = await fetch(assetUrl)
        if (!response.ok) return
        const dataUrl = await blobToDataUrl(await response.blob())
        inlinedCss = inlinedCss.replaceAll(match[0], `url("${dataUrl}")`)
      } catch {
        // Keep the original URL when an optional stylesheet asset cannot be read.
      }
    }),
  )

  return inlinedCss
}

export function CulturalCommandCenterFeature() {
  const [activeNav, setActiveNav] = useState('home')
  const [activeLayers, setActiveLayers] = useState(() => CULTURAL_LAYERS.map((layer) => layer.id))
  const [query, setQuery] = useState('')
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [mobilePanel, setMobilePanel] = useState<'layers' | 'events' | null>(null)
  const [selectedLayer, setSelectedLayer] = useState<TLayer | null>(null)

  function toggleLayer(id: string) {
    setActiveLayers((current) => (current.includes(id) ? current.filter((layerId) => layerId !== id) : [...current, id]))
  }

  function selectEvent(id: string) {
    setSelectedEventId(id)
    setActiveNav('event')
  }

  async function downloadInlineHtml() {
    const cssParts = await Promise.all(
      Array.from(document.styleSheets).map(async (styleSheet) => {
        const baseUrl = styleSheet.href ?? document.baseURI
        try {
          const cssText = Array.from(styleSheet.cssRules, (rule) => rule.cssText).join('\n')
          return inlineCssAssets(cssText, baseUrl)
        } catch {
          if (!styleSheet.href) return ''
          try {
            const response = await fetch(styleSheet.href)
            if (!response.ok) return ''
            return inlineCssAssets(await response.text(), styleSheet.href)
          } catch {
            return ''
          }
        }
      }),
    )
    const css = cssParts.join('\n')

    const snapshot = document.documentElement.cloneNode(true) as HTMLElement

    const sourceImages = Array.from(document.images)
    const snapshotImages = Array.from(snapshot.querySelectorAll('img'))
    await Promise.all(
      sourceImages.map(async (image, index) => {
        const clonedImage = snapshotImages[index]
        if (!clonedImage) return
        try {
          const response = await fetch(image.currentSrc || image.src)
          if (!response.ok) return
          clonedImage.src = await blobToDataUrl(await response.blob())
          clonedImage.removeAttribute('srcset')
        } catch {
          // Keep the original source as a fallback.
        }
      }),
    )

    const sourceCanvases = Array.from(document.querySelectorAll('canvas'))
    const snapshotCanvases = Array.from(snapshot.querySelectorAll('canvas'))
    sourceCanvases.forEach((canvas, index) => {
      const clonedCanvas = snapshotCanvases[index]
      if (!clonedCanvas) return
      try {
        const image = document.createElement('img')
        image.src = canvas.toDataURL('image/png')
        image.className = clonedCanvas.className
        image.setAttribute('style', `${clonedCanvas.getAttribute('style') ?? ''};width:100%;height:100%;object-fit:cover;`)
        clonedCanvas.replaceWith(image)
      } catch {
        // Leave the canvas in place if the browser blocks WebGL capture.
      }
    })

    snapshot.querySelectorAll('script, style, link[rel="stylesheet"], [data-export-ignore]').forEach((node) => node.remove())

    const inlineStyles = document.createElement('style')
    inlineStyles.textContent = css
    snapshot.querySelector('head')?.appendChild(inlineStyles)

    const blob = new Blob([`<!doctype html>\n${snapshot.outerHTML}`], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'cultural-command-center-inline.html'
    anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <CommandCenterScope className="flex h-screen w-full flex-col overflow-hidden bg-background-primary text-font-primary">
      <CommandHeader
        activeNav={activeNav}
        onNavChange={setActiveNav}
        onToggleLayers={() => setMobilePanel((current) => (current === 'layers' ? null : 'layers'))}
        onToggleEvents={() => setMobilePanel((current) => (current === 'events' ? null : 'events'))}
      />

      <main className="relative min-h-0 flex-1">
        <MapCanvas activeLayers={activeLayers} query={query} />

        <div
          className={cn(
            'absolute inset-y-3 left-3 z-20 w-80 max-w-full',
            mobilePanel === 'layers' ? 'block' : 'hidden',
            'lg:block',
          )}
        >
          <LayerPanel
            activeLayers={activeLayers}
            query={query}
            onQueryChange={setQuery}
            onToggleLayer={toggleLayer}
            onSetAllLayers={(enabled) => setActiveLayers(enabled ? CULTURAL_LAYERS.map((layer) => layer.id) : [])}
            onSelectLayer={setSelectedLayer}
            onClose={mobilePanel === 'layers' ? () => setMobilePanel(null) : undefined}
          />
        </div>

        <div
          className={cn(
            'absolute inset-y-3 right-3 z-20 w-80 max-w-full',
            mobilePanel === 'events' ? 'block' : 'hidden',
            'xl:block',
          )}
        >
          <ActivityPanel
            query={query}
            selectedEventId={selectedEventId}
            onSelectEvent={selectEvent}
            onClose={mobilePanel === 'events' ? () => setMobilePanel(null) : undefined}
          />
        </div>
      </main>

      <NewsTicker />

      <LayerDetailDialog
        layer={selectedLayer}
        open={selectedLayer !== null}
        onDownload={downloadInlineHtml}
        onOpenChange={(open) => {
          if (!open) setSelectedLayer(null)
        }}
      />
    </CommandCenterScope>
  )
}

const CommandCenterScope = styled.div`
  --command-accent: #ceae6e;
  --primary-light: color-mix(in srgb, var(--command-accent) 12%, var(--bg-primary));
  --primary-soft: color-mix(in srgb, var(--command-accent) 26%, var(--bg-secondary));
  --primary-base: var(--command-accent);
  --primary-bold: color-mix(in srgb, var(--command-accent) 82%, var(--tertiary-deep));
  --primary-deep: color-mix(in srgb, var(--command-accent) 64%, var(--tertiary-deep));
  --ring: var(--command-accent);
`
