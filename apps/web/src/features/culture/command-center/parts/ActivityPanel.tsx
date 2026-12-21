import PerfectScrollbar from 'react-perfect-scrollbar'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CULTURAL_EVENTS } from '../config/command-center.config'

type ActivityPanelProps = {
  query: string
  selectedEventId: string | null
  onSelectEvent: (id: string) => void
  onClose?: () => void
}

export function ActivityPanel({ query, selectedEventId, onSelectEvent, onClose }: ActivityPanelProps) {
  const events = CULTURAL_EVENTS.filter((event) => {
    const haystack = `${event.title} ${event.category} ${event.source} ${event.location}`.toLowerCase()
    return haystack.includes(query.toLowerCase())
  })

  return (
    <aside className="flex h-full w-full flex-col border border-border-primary bg-card" aria-label="Kalender kegiatan">
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-primary px-4">
        <div className="flex items-center gap-2">
          <i className="ph ph-calendar-dots text-body-lg text-primary" aria-hidden="true" />
          <h2 className="text-label-md font-bold text-font-primary">KALENDER KEGIATAN</h2>
        </div>
        {onClose ? (
          <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Tutup kalender kegiatan">
            <i className="ph ph-x" aria-hidden="true" />
          </Button>
        ) : null}
      </div>

      <div className="grid grid-cols-3 border-b border-border-primary bg-background-primary">
        <div className="border-r border-border-primary px-3 py-2">
          <p className="text-label-sm text-font-secondary">TERPANTAU</p>
          <p className="text-h6 font-bold text-font-primary">124</p>
        </div>
        <div className="border-r border-border-primary px-3 py-2">
          <p className="text-label-sm text-font-secondary">BULAN INI</p>
          <p className="text-h6 font-bold text-primary">28</p>
        </div>
        <div className="px-3 py-2">
          <p className="text-label-sm text-font-secondary">PRIORITAS</p>
          <p className="text-h6 font-bold text-error">06</p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        <PerfectScrollbar className="h-full">
          <div className="divide-y divide-border-primary">
            {events.map((event) => (
              <Button
                key={event.id}
                type="button"
                variant="ghost"
                onClick={() => onSelectEvent(event.id)}
                className={`h-auto w-full flex-col items-stretch justify-start gap-2 whitespace-normal border-l-2 p-4 text-left hover:bg-muted focus-visible:ring-1 focus-visible:ring-primary ${
                  selectedEventId === event.id ? 'border-primary bg-primary-soft' : 'border-transparent'
                }`}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="flex flex-wrap gap-1">
                    <Badge variant="info">{event.category}</Badge>
                    <Badge variant="warning">{event.source}</Badge>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-label-sm text-font-secondary">
                    <i className="ph ph-chart-line-up text-primary" aria-hidden="true" />
                    <strong className="text-label-md font-bold text-primary">{event.score}</strong>
                  </span>
                </span>
                <strong className="block text-label-md font-semibold leading-snug text-font-primary">{event.title}</strong>
                <span className="grid gap-1.5 border-l-2 border-primary pl-3">
                  <span className="flex items-start gap-2 text-body-sm text-font-secondary">
                    <i className="ph ph-map-pin mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                    {event.location}
                  </span>
                  <span className="flex items-center gap-2 text-body-sm font-medium text-font-primary">
                    <i className="ph ph-calendar-blank text-primary" aria-hidden="true" />
                    {event.date}
                  </span>
                </span>
              </Button>
            ))}
          </div>
        </PerfectScrollbar>
      </div>

      <div className="shrink-0 border-t border-border-primary p-3">
        <Button type="button" variant="outline" className="w-full text-label-md">
          LIHAT SEMUA EVENT <i className="ph ph-arrow-right" aria-hidden="true" />
        </Button>
      </div>
    </aside>
  )
}
