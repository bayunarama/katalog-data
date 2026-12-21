interface InfraMetricCardProps {
  label: string
  value: string | number
  unit: string
  delta: number
  deltaLabel: string
  icon: string
}

export function InfraMetricCard({ label, value, unit, delta, deltaLabel, icon }: InfraMetricCardProps) {
  const isPositive = delta > 0
  const isNeutral = delta === 0
  const deltaColor = isNeutral
    ? 'text-font-secondary'
    : isPositive
    ? 'text-success'
    : 'text-error'
  const deltaSign = isPositive ? '+' : ''

  return (
    <div className="bg-card border border-border-primary flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <span className="text-label-md font-medium text-font-secondary uppercase tracking-normal">{label}</span>
        <span className="text-font-secondary text-body-lg">{icon}</span>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-h2 font-bold text-font-primary leading-tight">{value}</span>
        <span className="text-h6 font-semibold text-font-secondary mb-1">{unit}</span>
      </div>
      <div className="flex items-center gap-1.5 border-t border-border-primary pt-3">
        <span className={`text-label-md font-semibold ${deltaColor}`}>
          {deltaSign}{delta} {deltaLabel}
        </span>
        <span className="text-label-sm text-font-secondary">vs last week</span>
      </div>
    </div>
  )
}
