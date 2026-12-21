import { TVehicleComposition } from '@/types/traffic-analytics'
import { CardShell } from './CardShell'

interface Props {
  data: TVehicleComposition
  freshness: string
}

export function VehicleCompositionCard({ data, freshness }: Props) {
  const segments = [
    { label: 'Kendaraan Pribadi', value: data.private, color: 'bg-primary', text: 'text-primary' },
    { label: 'Angkutan Umum', value: data.publicTransport, color: 'bg-secondary', text: 'text-secondary' },
    { label: 'Logistik (Truk)', value: data.logistics, color: 'bg-quaternary', text: 'text-quaternary' },
  ]

  return (
    <CardShell
      title="Vehicle Composition Mix"
      subtitle="Rasio komposisi kendaraan aktif"
      freshness={freshness}
    >
      {/* Stacked bar */}
      <div className="flex w-full h-3 overflow-hidden gap-px">
        {segments.map((s) => (
          <div key={s.label} className={`h-full ${s.color}`} style={{ width: `${s.value}%` }} />
        ))}
      </div>

      <div className="flex flex-col gap-2">
        {segments.map((s) => (
          <div key={s.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${s.color}`} />
              <span className="text-label-md font-regular text-font-secondary">{s.label}</span>
            </div>
            <span className={`text-label-md font-bold ${s.text}`}>{s.value}{data.unit}</span>
          </div>
        ))}
      </div>
    </CardShell>
  )
}
