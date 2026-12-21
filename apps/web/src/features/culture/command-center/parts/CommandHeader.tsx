import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import { COMMAND_NAVIGATION } from '../config/command-center.config'

type CommandHeaderProps = {
  activeNav: string
  onNavChange: (id: string) => void
  onToggleLayers: () => void
  onToggleEvents: () => void
}

const DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

const TIME_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
})

export function CommandHeader({ activeNav, onNavChange, onToggleLayers, onToggleEvents }: CommandHeaderProps) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className="relative z-30 flex h-16 shrink-0 items-center border-b border-border-primary bg-sidebar px-3 lg:px-5">
      <div className="flex min-w-0 items-center gap-3 border-r border-border-primary pr-4 lg:w-56">
        <img
          src="/images/kemenbud-command-logo.png"
          alt="Logo Kementerian Kebudayaan Republik Indonesia"
          className="h-10 w-10 shrink-0 object-contain"
        />
        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-label-sm font-semibold text-font-secondary">COMMAND CENTER</p>
          <p className="truncate text-label-md font-bold text-font-primary">KEMENBUD RI</p>
        </div>
      </div>

      <nav className="hidden h-full min-w-0 flex-1 items-stretch lg:flex" aria-label="Navigasi utama">
        {COMMAND_NAVIGATION.map((item) => {
          const active = item.id === activeNav
          return (
            <Button
              key={item.id}
              type="button"
              variant="ghost"
              onClick={() => onNavChange(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`h-full border-b-2 px-4 text-label-md ${
                active
                  ? 'border-primary bg-primary-soft text-font-primary'
                  : 'border-transparent text-font-secondary hover:text-font-primary'
              }`}
            >
              <i className={`ph ph-${item.icon} text-body-lg`} aria-hidden="true" />
              <span>{item.label}</span>
            </Button>
          )
        })}
      </nav>

      <div className="ml-auto hidden shrink-0 items-center gap-4 pl-4 md:flex">
        <div className="flex items-center gap-2 text-label-md tabular-nums">
          <i className="ph ph-clock text-tertiary" aria-hidden="true" />
          <strong className="font-semibold text-font-primary">{TIME_FORMATTER.format(now)} WIB</strong>
          <span className="text-font-secondary">{DATE_FORMATTER.format(now)}</span>
        </div>
        <div className="flex items-center gap-2 border-l border-border-primary pl-4">
          <span className="size-2 bg-success" aria-hidden="true" />
          <span className="text-label-sm font-semibold text-success">SYSTEM LIVE</span>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1 lg:hidden">
        <Button type="button" variant="outline" size="icon" onClick={onToggleLayers} aria-label="Buka panel layer">
          <i className="ph ph-stack text-body-lg" aria-hidden="true" />
        </Button>
        <Button type="button" variant="outline" size="icon" onClick={onToggleEvents} aria-label="Buka kalender kegiatan">
          <i className="ph ph-calendar-dots text-body-lg" aria-hidden="true" />
        </Button>
      </div>
    </header>
  )
}
