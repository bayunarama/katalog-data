import { TTravelTimeIndex } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'
import { StatusBadge } from './StatusBadge'

interface Props {
  data: TTravelTimeIndex
  freshness: string
}

const SPARKLINE_COLORS = { normal: '#2EA38C', warning: '#FFB81F', critical: '#FF6433' }

export function TravelTimeIndexCard({ data, freshness }: Props) {
  return (
    <CardShell
      title="Travel Time Index (TTI)"
      subtitle="Rasio waktu tempuh aktual vs normal"
      freshness={freshness}
    >
      <div>
        <div className="flex items-end gap-2">
          <p className="text-h2 font-bold text-font-primary leading-tight">{data.value}<span className="text-h5 font-medium text-font-secondary ml-1">{data.unit}</span></p>
          <p className="text-label-md font-regular text-font-secondary mb-1">lebih lambat</p>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <StatusBadge status={data.status} />
          <span className="text-label-sm font-regular text-font-secondary">
            Rata-rata keterlambatan: <span className="text-tertiary font-semibold">{data.avgDelayPer10Km} mnt/10km</span>
          </span>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren TTI 1 jam</p>
        <MiniSparkline data={data.sparkline} color={SPARKLINE_COLORS[data.status]} />
      </div>
    </CardShell>
  )
}
