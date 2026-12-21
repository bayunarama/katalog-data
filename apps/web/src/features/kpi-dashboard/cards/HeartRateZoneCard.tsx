import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/utils/cn'

// Zone proportions: Z1, Z2, Z3, Z4, Z5 (must sum to 100)
const DEFAULT_ZONES = [8, 46, 26, 14, 6]

const ZONE_LABELS = ['Z1', 'Z2', 'Z3', 'Z4', 'Z5']
const ZONE_COLORS = [
  'bg-info-soft',
  'bg-success',
  'bg-tertiary-soft',
  'bg-quaternary-soft',
  'bg-error-soft',
]
const ZONE_ACTIVE_COLORS = [
  'bg-info',
  'bg-success',
  'bg-tertiary',
  'bg-quaternary',
  'bg-error',
]

interface HeartRateZoneCardProps {
  className?: string
  zone2Pct?: number
  hrRecoveryBpm?: number
  zones?: number[]
}

export function HeartRateZoneCard({
  className,
  zone2Pct = 78.2,
  hrRecoveryBpm = 45,
  zones = DEFAULT_ZONES,
}: HeartRateZoneCardProps) {
  const zone5Pct = zones[4] ?? 0
  const isDangerous = zone5Pct > 10
  const valueColor = isDangerous ? 'text-error' : 'text-success'

  return (
    <Card className={cn('bg-card border border-border-primary', className)}>
      <CardHeader className="px-5 py-4 border-b border-border-primary">
        <div className="flex items-center justify-between">
          <span className="text-label-md font-medium text-font-secondary">HR Zone Efficiency</span>
          <Badge className="bg-quaternary-light text-quaternary-bold font-medium text-label-sm px-1.5 py-0.5">Running</Badge>
        </div>
      </CardHeader>
      <CardContent className="px-5 py-4 flex flex-col gap-4">
        {/* Main value */}
        <div className="flex flex-col gap-1">
          <span className={cn('text-h2 font-bold leading-tight', valueColor)}>
            {zone2Pct.toFixed(1)}%
          </span>
          <span className="text-label-sm font-regular text-font-secondary">
            Time in Zone 2 Aerobic target
          </span>
        </div>

        {/* Sub-metric */}
        <div className="flex items-center justify-between border-t border-border-primary pt-3">
          <span className="text-label-sm font-regular text-font-secondary">HR Recovery (1 min)</span>
          <span className="text-label-md font-semibold text-font-primary">−{hrRecoveryBpm} bpm</span>
        </div>

        {/* Segmented zone bar */}
        <div className="flex flex-col gap-2">
          <span className="text-label-sm font-regular text-font-secondary">Zone distribution — last run</span>
          <div className="flex h-4 w-full overflow-hidden gap-px">
            {zones.map((pct, i) => (
              <div
                key={i}
                className={cn(
                  i === 1 && !isDangerous ? ZONE_ACTIVE_COLORS[i] : ZONE_COLORS[i],
                  i === 4 && isDangerous ? ZONE_ACTIVE_COLORS[i] : '',
                )}
                style={{ width: `${pct}%` }}
              />
            ))}
          </div>
          {/* Zone labels */}
          <div className="flex gap-3 flex-wrap">
            {ZONE_LABELS.map((lbl, i) => (
              <div key={i} className="flex items-center gap-1">
                <div className={cn('w-2 h-2', i === 1 && !isDangerous ? ZONE_ACTIVE_COLORS[i] : i === 4 && isDangerous ? ZONE_ACTIVE_COLORS[i] : ZONE_COLORS[i])} />
                <span className="text-label-sm font-regular text-font-secondary">
                  {lbl} {zones[i]}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <div className={cn('w-1.5 h-1.5', isDangerous ? 'bg-error' : 'bg-success')} />
          <span className="text-label-sm font-regular text-font-secondary">
            {isDangerous
              ? 'Zone 5 exceeded safe threshold (>10 min anaerobic)'
              : 'Endurance-dominant session'}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
