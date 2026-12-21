import { ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface CardShellProps {
  title: string
  subtitle?: string
  freshness?: string
  children: ReactNode
  className?: string
}

export function CardShell({ title, subtitle, freshness, children, className }: CardShellProps) {
  return (
    <div className={cn('bg-card border border-border-primary flex flex-col', className)}>
      <div className="px-5 py-2 flex items-start justify-between gap-2">
        <div>
          <p className="text-label-md font-medium text-font-secondary uppercase tracking-wide">{title}</p>
          {subtitle && <p className="text-label-sm font-regular text-font-placeholder mt-0.5">{subtitle}</p>}
        </div>
        {freshness && (
          <span className="text-label-sm font-regular text-font-placeholder shrink-0 mt-0.5">{freshness}</span>
        )}
      </div>
      <div className="px-5 py-2 pb-3 flex-1 flex flex-col gap-2">{children}</div>
    </div>
  )
}
