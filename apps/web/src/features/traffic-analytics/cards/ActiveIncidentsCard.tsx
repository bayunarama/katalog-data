import { TActiveIncidents } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'

interface Props {
  data: TActiveIncidents
  freshness: string
}

const IMPACT_STYLE = {
  high: 'bg-error-light text-error-bold',
  medium: 'bg-warning-light text-warning-bold',
  low: 'bg-neutral-soft text-font-secondary',
}

export function ActiveIncidentsCard({ data, freshness }: Props) {
  return (
    <CardShell
      title="Active Incident Counter"
      subtitle="Kecelakaan · Perbaikan · Mogok"
      freshness={freshness}
    >
      <div className="flex items-end justify-between">
        <div>
          <p className="text-h2 font-bold text-font-primary leading-tight">{data.total}</p>
          <p className="text-label-sm font-regular text-font-secondary mt-0.5">total insiden aktif</p>
        </div>
        {data.newInLast5Min > 0 && (
          <span className="text-label-sm font-medium px-1.5 py-0.5 bg-error-light text-error-bold animate-pulse">
            +{data.newInLast5Min} baru (5m)
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { key: 'accident', label: 'Kecelakaan', ...data.breakdown.accident },
          { key: 'roadwork', label: 'Perbaikan', ...data.breakdown.roadwork },
          { key: 'breakdown', label: 'Mogok', ...data.breakdown.breakdown },
        ].map((item) => (
          <div key={item.key} className="bg-background-primary border border-border-primary p-2">
            <p className="text-h5 font-bold text-font-primary">{item.count}</p>
            <p className="text-label-sm font-regular text-font-secondary">{item.label}</p>
            <span className={`text-label-sm font-medium px-1.5 py-0.5 mt-1 inline-block ${IMPACT_STYLE[item.impact]}`}>
              {item.impact}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren insiden 1 jam</p>
        <MiniSparkline data={data.sparkline} color="#FF6433" />
      </div>
    </CardShell>
  )
}
