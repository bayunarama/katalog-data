import { TPeakLoadHour } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'

interface Props {
  data: TPeakLoadHour
  freshness: string
}

export function PeakLoadHourCard({ data, freshness }: Props) {
  const hrs = Math.floor(data.minutesUntilPeak / 60)
  const mins = data.minutesUntilPeak % 60
  const countdown = hrs > 0 ? `${hrs}j ${mins}m lagi` : `${mins}m lagi`

  return (
    <CardShell
      title="Peak Load Hour Estimation"
      subtitle="Estimasi puncak kepadatan berikutnya"
      freshness={freshness}
    >
      <div>
        <p className="text-h2 font-bold text-tertiary leading-tight">{data.estimatedTime}</p>
        <p className="text-label-md font-regular text-font-secondary mt-0.5">{countdown}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-neutral-deep relative overflow-hidden">
          <div className="h-full bg-tertiary" style={{ width: `${data.confidence}%` }} />
        </div>
        <span className="text-label-sm font-medium text-font-secondary shrink-0">{data.confidence}% confidence</span>
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren confidence 1 jam</p>
        <MiniSparkline data={data.sparkline} color="#FFB81F" />
      </div>
    </CardShell>
  )
}
