import { TAverageNetworkSpeed } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'

interface Props {
  data: TAverageNetworkSpeed
  freshness: string
}

export function AvgNetworkSpeedCard({ data, freshness }: Props) {
  const deviationAbs = Math.abs(data.deviationPercent)
  const statusColor =
    deviationAbs > 50 ? 'text-error-bold' : deviationAbs > 20 ? 'text-warning-bold' : 'text-success-bold'
  const sparkColor = deviationAbs > 50 ? '#FF6433' : deviationAbs > 20 ? '#FFB81F' : '#2EA38C'

  return (
    <CardShell
      title="Average Network Speed"
      subtitle="Rata-rata kecepatan sistem"
      freshness={freshness}
    >
      <div>
        <p className="text-h2 font-bold text-font-primary leading-tight">
          {data.value}<span className="text-h5 font-medium text-font-secondary ml-1">{data.unit}</span>
        </p>
        <div className="flex flex-col gap-0.5 mt-1">
          <span className="text-label-sm font-regular text-font-secondary">
            Free flow: <span className="text-font-primary font-medium">{data.freeFlowSpeed} km/h</span>
          </span>
          <span className={`text-label-sm font-medium ${statusColor}`}>
            {data.deviationPercent}% deviasi dari kecepatan ideal
          </span>
        </div>
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren kecepatan 1 jam</p>
        <MiniSparkline data={data.sparkline} color={sparkColor} />
      </div>
    </CardShell>
  )
}
