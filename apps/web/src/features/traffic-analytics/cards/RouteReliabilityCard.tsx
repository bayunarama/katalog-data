import { TRouteReliabilityScore } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'
import { StatusBadge } from './StatusBadge'

interface Props {
  data: TRouteReliabilityScore
  freshness: string
}

const SPARKLINE_COLORS = { normal: '#2EA38C', warning: '#FFB81F', critical: '#FF6433' }

export function RouteReliabilityCard({ data, freshness }: Props) {
  const pct = data.value
  const gap = data.threshold - pct

  return (
    <CardShell
      title="Route Reliability Score"
      subtitle="% rute utama dalam batas waktu normal"
      freshness={freshness}
    >
      <div>
        <p className="text-h2 font-bold text-font-primary leading-tight">
          {pct}<span className="text-h5 font-medium text-font-secondary ml-1">{data.unit}</span>
        </p>
        <div className="flex items-center gap-2 mt-1">
          <StatusBadge status={data.status} />
          <span className="text-label-sm font-regular text-font-secondary">
            Target: <span className="text-font-primary font-medium">{data.threshold}%</span>
            {gap > 0 && <span className="text-error-bold font-medium ml-1">(-{gap.toFixed(0)}%)</span>}
          </span>
        </div>
      </div>

      {/* Gauge bar */}
      <div className="w-full h-2 bg-neutral-deep relative overflow-hidden">
        <div
          className="h-full"
          style={{
            width: `${pct}%`,
            background: pct >= 90 ? 'var(--color-success)' : pct >= 75 ? 'var(--color-warning)' : 'var(--color-error)',
          }}
        />
        {/* threshold marker */}
        <div
          className="absolute top-0 bottom-0 w-px bg-font-secondary opacity-50"
          style={{ left: `${data.threshold}%` }}
        />
      </div>
      <p className="text-label-sm text-font-placeholder -mt-1">Threshold {data.threshold}%</p>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren 1 jam</p>
        <MiniSparkline data={data.sparkline} color={SPARKLINE_COLORS[data.status]} />
      </div>
    </CardShell>
  )
}
