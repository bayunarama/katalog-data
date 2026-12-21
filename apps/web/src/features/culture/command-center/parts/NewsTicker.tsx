import { Badge } from '@/components/ui/badge'
import { NEWS_ITEMS } from '../config/command-center.config'

export function NewsTicker() {
  return (
    <footer className="relative z-30 flex h-12 shrink-0 items-center border-t border-border-primary bg-sidebar">
      <div className="flex h-full shrink-0 items-center gap-2 border-r border-border-primary px-4 text-tertiary">
        <i className="ph-fill ph-lightning" aria-hidden="true" />
        <span className="text-label-sm font-bold">BREAKING</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center overflow-hidden">
        {NEWS_ITEMS.map((item, index) => (
          <div key={item.id} className="flex min-w-max items-center gap-3 border-r border-border-primary px-4">
            <span className="text-label-sm tabular-nums text-font-disabled">0{index + 1}/03</span>
            <Badge variant={item.severity === 'critical' ? 'destructive' : 'warning'}>
              {item.severity === 'critical' ? 'KRITIS' : 'PANTAU'}
            </Badge>
            <strong className="text-label-md font-semibold text-font-primary">{item.title}</strong>
            <span className="text-label-sm text-font-secondary">via {item.source}</span>
          </div>
        ))}
      </div>
      <div className="hidden h-full shrink-0 items-center border-l border-border-primary px-4 text-font-secondary md:flex">
        <i className="ph ph-eye" aria-hidden="true" />
      </div>
    </footer>
  )
}
