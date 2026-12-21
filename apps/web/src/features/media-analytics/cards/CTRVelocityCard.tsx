import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { TCTRVelocity } from '@/types/media-analytics'

interface Props {
  data: TCTRVelocity
}

function formatImpressions(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`
  return String(n)
}

export function CTRVelocityCard({ data }: Props) {
  const isUp = data.velocityDirection === 'up'
  const isStable = data.velocityDirection === 'stable'

  const valueColor = isUp ? 'text-primary' : 'text-font-secondary'

  const badgeClass = isUp
    ? 'bg-primary text-font-on-accent rounded-none'
    : 'bg-neutral-soft text-font-secondary rounded-none'

  const arrowIcon = isUp ? '↑' : isStable ? '—' : '↓'

  return (
    <Card className="bg-card border-border-primary rounded-none h-full flex flex-col">
      <CardHeader className="p-5 flex-row items-start justify-between gap-2 space-y-0 border-none pb-0">
        <CardTitle className="text-h6 font-semibold text-font-secondary">CTR Velocity</CardTitle>
        <Badge className={badgeClass}>
          {arrowIcon} {isUp ? '+' : ''}{data.velocityPercent}%
        </Badge>
      </CardHeader>
      <CardContent className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex items-end gap-1">
          <span className={`text-h2 font-bold ${valueColor}`}>
            {data.ctrPercent}
          </span>
          <span className={`text-h4 font-semibold ${valueColor} mb-1`}>%</span>
        </div>
        <p className="text-body-sm font-regular text-font-secondary">
          {formatImpressions(data.impressions)} Impressions dalam 24 jam
        </p>
      </CardContent>
    </Card>
  )
}
