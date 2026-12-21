import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'

// Flat area chart data — 01:00–04:00 AM hourly readings (watts)
const HOURLY_WATTS = [182, 184, 185, 186, 185, 184, 183, 185, 186, 184, 185, 183]

interface BaselineUtilityCardProps {
  className?: string
  baseloadWatts?: number
  applianceStandbyWatts?: number
}

function getLoadColor(watts: number) {
  if (watts < 200) return 'text-success'
  if (watts <= 400) return 'text-quaternary'
  return 'text-error'
}

function getLoadLabel(watts: number) {
  if (watts < 200) return { label: 'Healthy', variant: 'bg-success-light text-success' }
  if (watts <= 400) return { label: 'Anomaly', variant: 'bg-warning-light text-warning' }
  return { label: 'Leakage', variant: 'bg-error-light text-error-bold' }
}

export function BaselineUtilityCard({
  className,
  baseloadWatts = 185,
  applianceStandbyWatts = 45,
}: BaselineUtilityCardProps) {
  const { label, variant } = getLoadLabel(baseloadWatts)
  const maxWatts = Math.max(...HOURLY_WATTS)
  const minWatts = Math.min(...HOURLY_WATTS)

  return (
    <Card className={cn('bg-card border border-border-primary', className)}>
      <CardHeader className="px-5 py-4 border-b border-border-primary">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-medium text-font-secondary">Baseline Utility Load</span>
          <Badge className="bg-secondary-light text-secondary-bold font-medium text-label-sm px-1.5 py-0.5">Smart Home</Badge>
        </div>
      </CardHeader>
      <CardContent className="px-5 py-4 flex flex-col gap-4">
        {/* Main value */}
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-2">
            <span className={cn('text-h2 font-bold leading-tight', getLoadColor(baseloadWatts))}>
              {baseloadWatts}
            </span>
            <span className="text-h5 font-semibold text-font-secondary">W</span>
          </div>
          <span className="text-label-sm font-regular text-font-secondary">Standby draw · 01:00–04:00</span>
        </div>

        {/* Sub-metric */}
        <div className="flex items-center justify-between border-t border-border-primary pt-3">
          <span className="text-label-sm font-regular text-font-secondary">Smart Appliances Standby</span>
          <span className="text-label-md font-semibold text-font-primary">{applianceStandbyWatts} W</span>
        </div>

        {/* Solid mini area chart — flat baseline */}
        <div className="flex flex-col gap-2">
          <span className="text-label-sm font-regular text-font-secondary">Load curve — passive cycle</span>
          <div className="relative h-10 flex items-end gap-px overflow-hidden">
            {HOURLY_WATTS.map((w, i) => {
              const range = maxWatts - minWatts || 1
              const normalized = (w - minWatts) / range
              const heightPct = 60 + normalized * 40
              return (
                <div
                  key={i}
                  className="flex-1 bg-secondary-soft"
                  style={{ height: `${heightPct}%` }}
                />
              )
            })}
          </div>
          <div className="flex justify-between">
            <span className="text-label-sm font-regular text-font-secondary">01:00</span>
            <span className="text-label-sm font-regular text-font-secondary">04:00</span>
          </div>
        </div>

        {/* Status badge */}
        <div className="flex items-center gap-2">
          <div className={cn('w-1.5 h-1.5', baseloadWatts < 200 ? 'bg-success' : baseloadWatts <= 400 ? 'bg-quaternary' : 'bg-error')} />
          <span className={cn('text-label-sm font-medium px-1.5 py-0.5', variant)}>
            {label}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
