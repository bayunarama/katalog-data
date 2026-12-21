import { Fragment, useMemo, useState } from 'react'
import PerfectScrollbar from 'react-perfect-scrollbar'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import type { TLayer } from '../types/command-center.types'

type LayerDetailDialogProps = {
  layer: TLayer | null
  open: boolean
  onDownload: () => void
  onOpenChange: (open: boolean) => void
}

type TCulturalRecord = {
  id: string
  name: string
  entity: string
  detailLevel: string
  ethnicity: string
  type: string
  media: string
  regency: string
  province: string
}

const CULTURAL_RECORDS: TCulturalRecord[] = [
  { id: 'OP.6161.20260617.00001', name: 'Ketupat Kopou', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kota', ethnicity: 'Melayu Riau', type: 'Pengetahuan Tradisional', media: '—', regency: 'Kota Pekanbaru', province: 'Riau' },
  { id: 'OP.6151.20240226.00012', name: 'Baju Songkapnya', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kabupaten', ethnicity: 'Melayu Riau', type: 'Tradisional', media: '—', regency: 'Kab. Kampar', province: 'Riau' },
  { id: 'OP.6161.20260617.00003', name: 'Berarak Penganten Laki-laki', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kota', ethnicity: 'Melayu Riau', type: 'Ritus', media: 'Video', regency: 'Kota Pekanbaru', province: 'Riau' },
  { id: 'OP.6161.20260617.00004', name: 'Buang Tetemas', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kota', ethnicity: 'Melayu Riau', type: 'Pengetahuan Tradisional', media: 'Foto', regency: 'Kota Pekanbaru', province: 'Riau' },
  { id: 'OP.3273.20260620.00005', name: 'Batagor', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kota', ethnicity: 'Sunda', type: 'Kuliner Tradisional', media: 'Foto', regency: 'Kota Bandung', province: 'Jawa Barat' },
  { id: 'OP.1402.20260622.00006', name: 'Bolu Berendam', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kabupaten', ethnicity: 'Melayu Riau', type: 'Pengetahuan Tradisional', media: '—', regency: 'Kab. Indragiri Hulu', province: 'Riau' },
  { id: 'OP.3374.20260702.00011', name: 'Wayang Orang Ngesti Pandowo', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kota', ethnicity: 'Jawa', type: 'Seni Pertunjukan', media: 'Video', regency: 'Kota Semarang', province: 'Jawa Tengah' },
  { id: 'OP.5171.20260708.00018', name: 'Tari Baris Gede', entity: 'Objek Pemajuan Kebudayaan', detailLevel: 'Kota', ethnicity: 'Bali', type: 'Seni Pertunjukan', media: 'Video', regency: 'Kota Denpasar', province: 'Bali' },
]

export function LayerDetailDialog({ layer, open, onDownload, onOpenChange }: LayerDetailDialogProps) {
  const [query, setQuery] = useState('')
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null)

  const rows = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    if (!normalizedQuery) return CULTURAL_RECORDS

    return CULTURAL_RECORDS.filter((record) =>
      [record.id, record.name, record.entity, record.ethnicity, record.regency, record.province]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery),
    )
  }, [query])

  if (!layer) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex h-full max-h-screen w-full max-w-7xl flex-col gap-0 p-0 sm:h-5/6"
        onPointerDownOutside={(event) => event.preventDefault()}
        onFocusOutside={(event) => event.preventDefault()}
        onInteractOutside={(event) => event.preventDefault()}
      >
        <Button
          type="button"
          variant="outline"
          onClick={onDownload}
          data-export-ignore
          className="absolute right-16 top-4 z-20 gap-2 text-label-sm font-semibold"
          aria-label="Download halaman detail sebagai HTML dengan CSS inline"
        >
          <i className="ph-bold ph-download-simple text-body-lg" aria-hidden="true" />
          DOWNLOAD PAGE
        </Button>

        <DialogHeader className="shrink-0 gap-4 border-b border-border-primary px-5 py-5 pr-16 text-left md:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{layer.label.toUpperCase()}</Badge>
            <Badge variant="neutral">{layer.count.toLocaleString('id-ID')} objek</Badge>
          </div>
          <div>
            <DialogTitle className="text-h4 font-bold text-font-primary">Rincian Data — Indonesia</DialogTitle>
            <DialogDescription className="mt-2 flex items-center gap-2 text-body-sm text-font-secondary">
              <i className="ph ph-map-pin text-primary" aria-hidden="true" /> Data terverifikasi dari seluruh wilayah
            </DialogDescription>
          </div>
          <div className="relative max-w-lg">
            <i className="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-font-secondary" aria-hidden="true" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama, nomor, kategori, atau wilayah..."
              aria-label="Cari data pada layer"
              className="pl-9 text-label-md"
            />
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 overflow-hidden">
          <PerfectScrollbar className="h-full">
            <Table>
              <TableHeader className="sticky top-0 z-10 bg-card">
                <TableRow>
                  <TableHead>Nama objek</TableHead>
                  <TableHead>Number</TableHead>
                  <TableHead>Provinsi</TableHead>
                  <TableHead>Regency</TableHead>
                  <TableHead>Entitas kebudayaan</TableHead>
                  <TableHead>Ethnicity</TableHead>
                  <TableHead className="w-12 text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((record) => {
                  const expanded = expandedRowId === record.id
                  return (
                    <Fragment key={record.id}>
                      <TableRow className={expanded ? 'bg-primary-soft hover:bg-primary-soft' : undefined}>
                        <TableCell className="min-w-64 font-semibold">{record.name}</TableCell>
                        <TableCell className="whitespace-nowrap text-body-sm text-font-secondary">{record.id}</TableCell>
                        <TableCell className="whitespace-nowrap">{record.province}</TableCell>
                        <TableCell className="min-w-40">{record.regency}</TableCell>
                        <TableCell className="min-w-56">{record.entity}</TableCell>
                        <TableCell className="whitespace-nowrap">{record.ethnicity}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setExpandedRowId(expanded ? null : record.id)}
                            aria-expanded={expanded}
                            aria-label={`${expanded ? 'Tutup' : 'Buka'} detail ${record.name}`}
                            className="text-font-secondary hover:text-primary"
                          >
                            <i className={`ph ph-caret-right transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden="true" />
                          </Button>
                        </TableCell>
                      </TableRow>

                      {expanded ? (
                        <TableRow className="bg-background-primary hover:bg-background-primary">
                          <TableCell colSpan={7} className="p-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                              <div>
                                <p className="text-label-sm font-semibold text-font-secondary">TYPE</p>
                                <p className="mt-1 text-label-md text-font-primary">{record.type}</p>
                              </div>
                              <div>
                                <p className="text-label-sm font-semibold text-font-secondary">DETAIL LEVEL</p>
                                <p className="mt-1 text-label-md text-font-primary">{record.detailLevel}</p>
                              </div>
                              <div>
                                <p className="text-label-sm font-semibold text-font-secondary">MEDIA</p>
                                <p className="mt-1 text-label-md text-font-primary">{record.media}</p>
                              </div>
                              <div>
                                <p className="text-label-sm font-semibold text-font-secondary">DETAIL CREATE DATE</p>
                                <p className="mt-1 text-label-md tabular-nums text-font-primary">2026-06-17 07:24:25</p>
                              </div>
                              <div>
                                <p className="text-label-sm font-semibold text-font-secondary">DETAIL VERVAL DATE</p>
                                <p className="mt-1 text-label-md tabular-nums text-font-primary">2026-06-17 00:00:00</p>
                              </div>
                              <div className="md:col-span-2 lg:col-span-3">
                                <p className="text-label-sm font-semibold text-font-secondary">DESKRIPSI</p>
                                <p className="mt-1 max-w-4xl text-body-sm leading-relaxed text-font-primary">
                                  {record.name} merupakan bagian dari {record.entity.toLowerCase()} yang berasal dari {record.regency}, {record.province}, dan terkait dengan masyarakat {record.ethnicity}.
                                </p>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      ) : null}
                    </Fragment>
                  )
                })}
              </TableBody>
            </Table>

            {rows.length === 0 ? (
              <div className="grid min-h-48 place-items-center p-6 text-center">
                <div>
                  <i className="ph ph-magnifying-glass text-h4 text-font-secondary" aria-hidden="true" />
                  <p className="mt-2 text-label-md font-semibold text-font-primary">Data tidak ditemukan</p>
                  <p className="mt-1 text-body-sm text-font-secondary">Coba gunakan kata kunci lain.</p>
                </div>
              </div>
            ) : null}
          </PerfectScrollbar>
        </div>

        <div className="flex shrink-0 items-center justify-between border-t border-border-primary px-5 py-3 md:px-6">
          <span className="text-label-md text-font-secondary">
            Menampilkan <strong className="font-semibold text-font-primary">{rows.length}</strong> dari {layer.count.toLocaleString('id-ID')} objek
          </span>
          <span className="hidden items-center gap-2 text-label-sm text-success sm:flex">
            <i className="ph-fill ph-seal-check" aria-hidden="true" /> Data terverifikasi
          </span>
        </div>
      </DialogContent>
    </Dialog>
  )
}
