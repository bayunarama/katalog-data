import { TCongestionIndex } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'
import { StatusBadge } from './StatusBadge'

interface Props {
  data: TCongestionIndex
  freshness: string
}

const SPARKLINE_COLORS = { normal: '#2EA38C', warning: '#FFB81F', critical: '#FF6433' }

export function CongestionIndexCard({ data, freshness }: Props) {
  const sparkColor = SPARKLINE_COLORS[data.status]
  const isUp = data.changeVs30Min >= 0

  return (
    <CardShell
      title="City Congestion Index"
      subtitle="Live — skor intensitas jaringan"
      freshness={freshness}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-h2 font-bold text-font-primary leading-tight">{data.value}<span className="text-h5 font-medium text-font-secondary ml-1">{data.unit}</span></p>
          <div className="flex items-center gap-2 mt-1">
            <StatusBadge status={data.status} />
            <span className={`text-label-sm font-medium ${isUp ? 'text-error-bold' : 'text-success-bold'}`}>
              {isUp ? '▲' : '▼'} {Math.abs(data.changeVs30Min)}% vs 30m lalu
            </span>
          </div>
        </div>
      </div>

      {/* Status bar */}
      <div className="w-full h-2 bg-neutral-deep rounded-none relative overflow-hidden">
        <div
          className="h-full transition-all"
          style={{
            width: `${data.value}%`,
            background: data.status === 'normal' ? 'var(--color-success)' : data.status === 'warning' ? 'var(--color-warning)' : 'var(--color-error)',
          }}
        />
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren 1 jam terakhir</p>
        <MiniSparkline data={data.sparkline} color={sparkColor} />
      </div>
    </CardShell>
  )
}
