import { TInflowOutflow } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'
import { MiniSparkline } from './MiniSparkline'
import { StatusBadge } from './StatusBadge'

interface Props {
  data: TInflowOutflow
  freshness: string
}

const VC_STATUS_COLOR = { normal: 'text-success-bold', warning: 'text-warning-bold', critical: 'text-error-bold' }
const SPARKLINE_COLORS = { normal: '#2EA38C', warning: '#FFB81F', critical: '#FF6433' }

export function InflowOutflowCard({ data, freshness }: Props) {
  return (
    <CardShell
      title="Inflow / Outflow Volume"
      subtitle="Total kendaraan per jam · V/C Ratio gerbang utama"
      freshness={freshness}
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-background-primary border border-border-primary p-3">
          <p className="text-label-sm font-medium text-font-secondary mb-1">▲ Masuk</p>
          <p className="text-h4 font-bold text-primary">{data.inflow.toLocaleString()}</p>
          <p className="text-label-sm text-font-placeholder">{data.unit}</p>
        </div>
        <div className="bg-background-primary border border-border-primary p-3">
          <p className="text-label-sm font-medium text-font-secondary mb-1">▼ Keluar</p>
          <p className="text-h4 font-bold text-secondary">{data.outflow.toLocaleString()}</p>
          <p className="text-label-sm text-font-placeholder">{data.unit}</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-label-sm text-font-secondary">V/C Ratio:</span>
        <span className={`text-label-md font-bold ${VC_STATUS_COLOR[data.vcStatus]}`}>{data.vcRatio}</span>
        <StatusBadge status={data.vcStatus} />
      </div>

      <div className="flex flex-col">
        <p className="text-label-sm font-medium text-font-secondary mb-1">Tren inflow 1 jam</p>
        <MiniSparkline data={data.sparkline} color={SPARKLINE_COLORS[data.vcStatus]} />
      </div>
    </CardShell>
  )
}
