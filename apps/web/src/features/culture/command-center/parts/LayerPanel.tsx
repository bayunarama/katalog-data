import { useState } from 'react'
import PerfectScrollbar from 'react-perfect-scrollbar'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { CULTURAL_LAYERS } from '../config/command-center.config'
import type { TLayer } from '../types/command-center.types'

type LayerPanelProps = {
  activeLayers: string[]
  query: string
  onQueryChange: (value: string) => void
  onToggleLayer: (id: string) => void
  onSetAllLayers: (enabled: boolean) => void
  onSelectLayer: (layer: TLayer) => void
  onClose?: () => void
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

type TChildLayer = { id: string; label: string; icon: string; tone: string; count: number }

const LAYER_CHILDREN: Record<string, TChildLayer[]> = {
  heritage: [
    { id: 'building', label: 'Kategori Bangunan', icon: 'buildings', tone: 'text-tertiary', count: 326 },
    { id: 'object', label: 'Kategori Benda', icon: 'cube', tone: 'text-quaternary', count: 418 },
    { id: 'area', label: 'Kategori Kawasan', icon: 'map-trifold', tone: 'text-success', count: 87 },
    { id: 'site', label: 'Kategori Situs', icon: 'mountains', tone: 'text-quinary', count: 291 },
    { id: 'structure', label: 'Kategori Struktur', icon: 'bridge', tone: 'text-primary', count: 162 },
  ],
  issues: [
    { id: 'preservation', label: 'Isu Pelestarian', icon: 'shield-warning', tone: 'text-error', count: 14 },
    { id: 'dispute', label: 'Sengketa Kebudayaan', icon: 'scales', tone: 'text-error', count: 9 },
    { id: 'narrative', label: 'Narasi Kebudayaan', icon: 'chats', tone: 'text-error', count: 14 },
  ],
  people: [
    { id: 'artist', label: 'Seniman & Budayawan', icon: 'user-focus', tone: 'text-primary', count: 384 },
    { id: 'expert', label: 'Tenaga Ahli Budaya', icon: 'identification-card', tone: 'text-primary', count: 246 },
    { id: 'community', label: 'Komunitas Budaya', icon: 'users-four', tone: 'text-primary', count: 312 },
  ],
  institutions: [
    { id: 'government', label: 'Lembaga Pemerintah', icon: 'bank', tone: 'text-secondary', count: 84 },
    { id: 'community', label: 'Lembaga Masyarakat', icon: 'buildings', tone: 'text-secondary', count: 147 },
    { id: 'education', label: 'Lembaga Pendidikan', icon: 'student', tone: 'text-secondary', count: 85 },
  ],
  facilities: [
    { id: 'museum', label: 'Museum', icon: 'bank', tone: 'text-quaternary', count: 126 },
    { id: 'gallery', label: 'Galeri & Ruang Pamer', icon: 'image-square', tone: 'text-quaternary', count: 158 },
    { id: 'performance', label: 'Gedung Pertunjukan', icon: 'theater', tone: 'text-quaternary', count: 191 },
  ],
  advancement: [
    { id: 'tradition', label: 'Tradisi Lisan', icon: 'microphone-stage', tone: 'text-quinary', count: 118 },
    { id: 'custom', label: 'Adat Istiadat', icon: 'users', tone: 'text-quinary', count: 176 },
    { id: 'knowledge', label: 'Pengetahuan Tradisional', icon: 'book-open-text', tone: 'text-quinary', count: 334 },
  ],
  suspected: [
    { id: 'registered', label: 'Sudah Diregistrasi', icon: 'seal-check', tone: 'text-success', count: 72 },
    { id: 'verification', label: 'Dalam Verifikasi', icon: 'magnifying-glass', tone: 'text-success', count: 64 },
    { id: 'recommendation', label: 'Tahap Rekomendasi', icon: 'clipboard-text', tone: 'text-success', count: 53 },
  ],
  intangible: [
    { id: 'performance', label: 'Seni Pertunjukan', icon: 'mask-happy', tone: 'text-primary', count: 283 },
    { id: 'ritual', label: 'Ritus & Perayaan', icon: 'sparkle', tone: 'text-primary', count: 196 },
    { id: 'craft', label: 'Kemahiran & Kerajinan', icon: 'hand', tone: 'text-primary', count: 272 },
  ],
}

export function LayerPanel({ activeLayers, query, onQueryChange, onToggleLayer, onSetAllLayers, onSelectLayer, onClose }: LayerPanelProps) {
  const filteredLayers = CULTURAL_LAYERS.filter((layer) => layer.label.toLowerCase().includes(query.toLowerCase()))
  const allLayersActive = activeLayers.length === CULTURAL_LAYERS.length
  const someLayersActive = activeLayers.length > 0 && !allLayersActive
  const [activeCategories, setActiveCategories] = useState(() =>
    Object.entries(LAYER_CHILDREN).flatMap(([layerId, categories]) => categories.map((category) => `${layerId}-${category.id}`)),
  )

  function toggleCategory(id: string) {
    setActiveCategories((current) => current.includes(id) ? current.filter((categoryId) => categoryId !== id) : [...current, id])
  }

  return (
    <aside className="flex h-full w-full flex-col border border-border-primary bg-card" aria-label="Layer informasi">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-primary px-4">
        <div className="flex min-w-0 items-center gap-2">
          <i className="ph ph-stack text-body-lg text-primary" aria-hidden="true" />
          <h2 className="text-label-md font-bold text-font-primary">LAYER INFORMASI</h2>
          <span className="bg-primary-soft px-1.5 py-0.5 text-label-sm font-semibold text-primary">{activeLayers.length}</span>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-label-sm font-semibold text-font-secondary">
            <Checkbox
              checked={someLayersActive ? 'indeterminate' : allLayersActive}
              onCheckedChange={(checked) => onSetAllLayers(checked === true)}
              aria-label="Pilih semua layer"
            />
            <span className="hidden sm:inline">Semua</span>
          </label>
          {onClose ? (
            <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Tutup panel layer">
              <i className="ph ph-x" aria-hidden="true" />
            </Button>
          ) : null}
        </div>
      </div>

      <div className="shrink-0 p-3">
        <div className="relative">
          <i className="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-font-secondary" aria-hidden="true" />
          <Input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Cari layer..."
            aria-label="Cari layer informasi"
            className="pl-9 text-label-md"
          />
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <PerfectScrollbar className="h-full px-3 pb-3">
          <Accordion type="single" collapsible className="flex flex-col gap-2">
            {filteredLayers.map((layer) => {
              const checked = activeLayers.includes(layer.id)
              return (
                <AccordionItem
                  key={layer.id}
                  value={layer.id}
                  className={`w-full border transition-colors ${checked ? 'border-border-secondary bg-muted' : 'border-border-primary'}`}
                >
                  <div className="flex min-h-14 w-full items-center gap-3 px-3">
                    <Checkbox checked={checked} onCheckedChange={() => onToggleLayer(layer.id)} aria-label={`Tampilkan ${layer.label}`} />
                    <div className="min-w-0 flex-1">
                      <AccordionTrigger className="w-full min-w-0 items-center justify-between gap-3 py-2 hover:no-underline [&>i]:ml-auto [&>i]:shrink-0">
                        <span className={`grid size-9 shrink-0 place-items-center border border-border-primary ${TONE_CLASSES[layer.tone]}`}>
                          <i className={`ph-fill ph-${layer.icon} text-h5`} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1 pr-2 text-left">
                          <span className="block whitespace-normal break-words text-label-md font-semibold leading-snug text-font-primary">{layer.label}</span>
                        </span>
                      </AccordionTrigger>
                    </div>
                  </div>

                  <AccordionContent className="border-t border-border-primary px-3 pb-3 pt-3">
                    <div className="flex flex-col gap-2 border-l-2 border-border-secondary pl-3">
                        {LAYER_CHILDREN[layer.id].map((category) => (
                          <div key={category.id} className="flex min-h-12 items-center gap-3 border border-border-primary bg-background-primary px-3 py-2">
                            <Checkbox
                              checked={activeCategories.includes(`${layer.id}-${category.id}`)}
                              onCheckedChange={() => toggleCategory(`${layer.id}-${category.id}`)}
                              aria-label={`Tampilkan ${category.label}`}
                            />
                            <span className={`relative grid size-8 shrink-0 place-items-center border border-border-primary ${category.tone}`}>
                              <i className={`ph-fill ph-${category.icon} text-h5`} aria-hidden="true" />
                              <span className="absolute -bottom-1 -right-1 size-2 border border-background-primary bg-success" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1 text-left">
                              <span className="block whitespace-normal break-words text-label-sm font-semibold leading-snug text-font-primary">{category.label}</span>
                              <span className="mt-0.5 block text-label-sm text-font-secondary">{category.count.toLocaleString('id-ID')} objek</span>
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="ml-auto shrink-0 text-font-secondary hover:text-primary"
                              onClick={() => onSelectLayer({
                                ...layer,
                                id: `${layer.id}-${category.id}`,
                                label: category.label,
                                icon: category.icon,
                                count: category.count,
                              })}
                              aria-label={`Lihat detail ${category.label}`}
                            >
                              <i className="ph ph-caret-right" aria-hidden="true" />
                            </Button>
                          </div>
                        ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </PerfectScrollbar>
      </div>
    </aside>
  )
}
