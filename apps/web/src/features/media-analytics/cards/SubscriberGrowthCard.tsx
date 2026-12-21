import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import type { TSubscriberGrowth } from '@/types/media-analytics'

interface Props {
  data: TSubscriberGrowth
}

export function SubscriberGrowthCard({ data }: Props) {
  const exceeded = data.milestoneProgress >= data.milestoneTarget
  const progressPct = Math.min(
    Math.round((data.milestoneProgress / data.milestoneTarget) * 100),
    100
  )

  return (
    <Card className="bg-card border-border-primary rounded-none h-full flex flex-col">
      <CardHeader className="p-5 flex-row items-start justify-between gap-2 space-y-0 border-none pb-0">
        <CardTitle className="text-h6 font-semibold text-font-secondary">Subscriber Growth</CardTitle>
        <Badge className={`rounded-none ${exceeded ? 'bg-success text-font-on-accent' : 'bg-info text-font-on-accent'}`}>
          {exceeded ? 'TARGET EXCEEDED' : 'ON TRACK'}
        </Badge>
      </CardHeader>
      <CardContent className="p-5 flex flex-col gap-4 flex-1">
        <div className="flex flex-col gap-1">
          <span className="text-h2 font-bold text-success">
            +{data.netFollowers.toLocaleString()}
          </span>
          <span className="text-body-sm font-regular text-font-secondary">
            Followers / Minggu
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-label-sm font-medium text-font-secondary">
              Conversion Rate
            </span>
            <span className="text-label-sm font-semibold text-font-primary">
              {data.conversionRate}%
            </span>
          </div>
          <Progress
            value={progressPct}
            className="h-2 rounded-none bg-border-primary"
          />
          <span className="text-label-sm font-regular text-font-secondary">
            {data.milestoneProgress.toLocaleString()} / {data.milestoneTarget.toLocaleString()} Monthly Target
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
