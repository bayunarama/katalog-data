import PerfectScrollbar from 'react-perfect-scrollbar'
import { useIncidentStore, useDisasterMapStore } from '@/features/disaster'
import type { TEmergencyCall } from '@/features/disaster'

const URGENCY_CONFIG = {
  critical: { label: 'KRITIS', color: 'text-error', bg: 'bg-error/10 border-error/30' },
  high: { label: 'TINGGI', color: 'text-warning', bg: 'bg-warning/10 border-warning/30' },
  medium: { label: 'SEDANG', color: 'text-info', bg: 'bg-info/10 border-info/30' },
  low: { label: 'RENDAH', color: 'text-font-secondary', bg: 'bg-background-primary border-border-primary' },
} as const

function CallItem({ call }: { call: TEmergencyCall }) {
  const setZoomTarget = useDisasterMapStore((s) => s.setZoomTarget)
  const cfg = URGENCY_CONFIG[call.urgency]

  return (
    <button
      onClick={() => setZoomTarget({ lngLat: call.lngLat, zoom: 15 })}
      className={`w-full text-left rounded border px-2.5 py-2 transition-colors hover:bg-background-primary ${cfg.bg}`}
    >
      <div className="flex items-center gap-2 mb-0.5">
        <span className={`text-[9px] font-bold tracking-widest ${cfg.color}`}>{cfg.label}</span>
        <span className="text-label-sm text-font-disabled ml-auto">{call.timestamp}</span>
        {call.hasMedia && <i className="ph ph-camera text-font-secondary text-xs" />}
      </div>
      <p className="text-label-sm text-font-primary line-clamp-2">{call.message}</p>
      {call.reporterName && (
        <span className="text-label-sm text-font-disabled mt-0.5 block">— {call.reporterName}</span>
      )}
    </button>
  )
}

export function EmergencyCallsWidget() {
  const calls = useIncidentStore((s) => s.emergencyCalls)

  return (
    <div className="absolute top-4 right-4 z-10 w-[260px] rounded-lg border border-border-primary bg-card backdrop-blur-md shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border-primary">
        <i className="ph-fill ph-phone-call text-error text-base" />
        <span className="text-label-sm font-semibold text-font-primary uppercase tracking-widest">Laporan Darurat</span>
        <span className="ml-auto rounded-full bg-error/15 px-1.5 py-0.5 text-[9px] font-bold text-error">
          {calls.filter((c) => c.urgency === 'critical' || c.urgency === 'high').length} urgen
        </span>
      </div>
      <PerfectScrollbar style={{ maxHeight: 320 }} className="p-2 flex flex-col gap-1.5">
        {calls.map((call) => (
          <CallItem key={call.id} call={call} />
        ))}
      </PerfectScrollbar>
    </div>
  )
}
