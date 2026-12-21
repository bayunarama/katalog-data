interface MetricCardProps {
  label: string
  value: React.ReactNode
  sub: React.ReactNode
  badge?: React.ReactNode
  footer?: React.ReactNode
}

export function MetricCard({ label, value, sub, badge, footer }: MetricCardProps) {
  return (
    <div className="bg-card border border-border-primary flex flex-col justify-between">
      <div className="px-5 py-4 flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-label-md font-medium text-font-secondary">{label}</span>
          <span className="text-h2 font-bold text-font-primary leading-tight">{value}</span>
          <span className="text-label-md font-medium">{sub}</span>
        </div>
        {badge && <div>{badge}</div>}
      </div>
      {footer && <div>{footer}</div>}
    </div>
  )
}
