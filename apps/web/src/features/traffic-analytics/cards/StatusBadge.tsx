type StatusLevel = 'normal' | 'warning' | 'critical'

interface StatusBadgeProps {
  status: StatusLevel
  label?: string
}

const STATUS_CONFIG: Record<StatusLevel, { dot: string; text: string; bg: string; pulse?: boolean }> = {
  normal: { dot: 'bg-success', text: 'text-success-bold', bg: 'bg-success-light', pulse: false },
  warning: { dot: 'bg-warning', text: 'text-warning-bold', bg: 'bg-warning-light', pulse: false },
  critical: { dot: 'bg-error', text: 'text-error-bold', bg: 'bg-error-light', pulse: true },
}

const STATUS_LABEL: Record<StatusLevel, string> = {
  normal: 'Normal',
  warning: 'Warning',
  critical: 'Critical',
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const cfg = STATUS_CONFIG[status]
  return (
    <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-label-sm font-medium ${cfg.bg} ${cfg.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot} ${cfg.pulse ? 'animate-pulse' : ''}`} />
      {label ?? STATUS_LABEL[status]}
    </span>
  )
}
