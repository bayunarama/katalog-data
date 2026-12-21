import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { TEngagementIndex } from '@/types/media-analytics'

interface Props {
  data: TEngagementIndex
}

export function EngagementIndexCard({ data }: Props) {
  const valueColor = data.isViral ? 'text-quaternary' : 'text-font-primary'

  return (
    <Card className="bg-card border-border-primary rounded-none h-full flex flex-col">
      <CardHeader className="p-5 flex-row items-start justify-between gap-2 space-y-0 border-none pb-0">
        <CardTitle className="text-h6 font-semibold text-font-secondary">Engagement Index</CardTitle>
        <Badge
          className={`rounded-none ${data.isViral ? 'bg-quaternary text-font-on-accent' : 'bg-neutral-soft text-font-secondary'}`}
        >
          {data.isViral ? 'VIRAL' : 'STABLE'}
        </Badge>
      </CardHeader>
      <CardContent className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex items-end gap-3">
          <span className={`text-h2 font-bold ${valueColor}`}>
            {data.engagementScore}%
          </span>
          {data.isViral && (
            <div className="relative flex items-center justify-center mb-2">
              <div className="w-3 h-3 rounded-full bg-quaternary animate-ping absolute" />
              <div className="w-3 h-3 rounded-full bg-quaternary" />
            </div>
          )}
        </div>
        <p className="text-body-sm font-regular text-font-secondary">
          <span className="text-font-primary font-semibold">{data.topInteractionPercent}%</span>{' '}
          {data.topInteractionType}
        </p>
      </CardContent>
    </Card>
  )
}
