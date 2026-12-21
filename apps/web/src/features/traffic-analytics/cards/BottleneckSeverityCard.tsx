import { TBottleneckSeverityScore } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'
import { StatusBadge } from './StatusBadge'

interface Props {
  data: TBottleneckSeverityScore
  freshness: string
}

const SPARKLINE_COLORS = { normal: '#2EA38C', warning: '#FFB81F', critical: '#FF6433' }

export function BottleneckSeverityCard({ data, freshness }: Props) {
  return (
    <CardShell
      title="Bottleneck Severity Score"
      subtitle="Durasi × Panjang kemacetan terparah"
      freshness={freshness}
    >
      <div>
        <p className="text-h2 font-bold text-font-primary leading-tight">
          {data.value}<span className="text-h5 font-medium text-font-secondary ml-1">{data.unit}</span>
        </p>
        <div className="flex items-center gap-2 mt-1">
          <StatusBadge status={data.status} />
        </div>
      </div>

      <div className="bg-background-primary border border-border-primary p-3">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Titik terparah</p>
        <p className="text-label-md font-semibold text-quaternary">{data.topBottleneck}</p>
        <div className="flex gap-4 mt-1">
          <span className="text-label-sm text-font-secondary">Durasi: <span className="text-font-primary font-medium">{data.durationMin} mnt</span></span>
          <span className="text-label-sm text-font-secondary">Panjang: <span className="text-font-primary font-medium">{data.lengthKm} km</span></span>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren intensitas 1 jam</p>
        <MiniSparkline data={data.sparkline} color={SPARKLINE_COLORS[data.status]} />
      </div>
    </CardShell>
  )
}
