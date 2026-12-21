import { useIncidentStore } from '@/features/disaster'

export function ImpactSummaryWidget() {
  const impact = useIncidentStore((s) => s.impact)

  const stats = [
    { icon: 'users', label: 'Est. Korban', value: impact.estimatedVictims.toLocaleString('id-ID'), color: 'text-error' },
    { icon: 'person-simple-run', label: 'Dievakuasi', value: impact.evacuated.toLocaleString('id-ID'), color: 'text-success' },
    { icon: 'buildings', label: 'Bangunan Rusak', value: impact.buildingsDamaged.toLocaleString('id-ID'), color: 'text-warning' },
    { icon: 'map-trifold', label: 'Area (km²)', value: impact.areasAffectedKm2.toFixed(1), color: 'text-info' },
    { icon: 'house-simple', label: 'Posko Aktif', value: impact.activeShelters.toString(), color: 'text-info' },
    { icon: 'first-aid-kit', label: 'Tim Respons', value: impact.rescueTeamsDeployed.toString(), color: 'text-success' },
  ]

  return (
    <div className="absolute top-4 left-4 z-10 w-[240px] rounded-lg border border-border-primary bg-card backdrop-blur-md shadow-lg overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border-primary">
        <i className="ph-fill ph-warning-octagon text-error text-base" />
        <span className="text-label-sm font-semibold text-font-primary uppercase tracking-widest">Ringkasan Dampak</span>
        <span className="ml-auto flex items-center gap-1 text-label-sm text-success font-medium">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Live
        </span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-border-primary">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-0.5 px-3 py-2 bg-card">
            <div className="flex items-center gap-1.5">
              <i className={`ph ph-${s.icon} ${s.color} text-sm`} />
              <span className="text-label-sm text-font-secondary">{s.label}</span>
            </div>
            <span className={`text-body-sm font-bold ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
