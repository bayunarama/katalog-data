import { cn } from '@/utils/cn'
import { useNavigate } from 'react-router-dom'

const BUILD_STEPS = [
  { id: 'source', title: 'Source', meta: '4 categories · 2 frameworks', complete: true, path: '/agent/source' },
  { id: 'flow', title: 'Flow', meta: '2 agents · 1 wave', complete: true, path: '/agent' },
  { id: 'output', title: 'Output', meta: '2 tables · schema v2', complete: true },
  { id: 'release', title: 'Release', meta: 'draft v21 · not released', complete: false },
]

interface HorizontalBuildStepperProps {
  className?: string
  activeStep?: 'source' | 'flow' | 'output' | 'release'
  compact?: boolean
}

export function HorizontalBuildStepper({ className, activeStep = 'flow', compact = false }: HorizontalBuildStepperProps) {
  const navigate = useNavigate()
  const activeIndex = BUILD_STEPS.findIndex((step) => step.id === activeStep)

  if (compact) {
    return (
      <section
        className={cn('overflow-x-auto bg-transparent py-2', className)}
        aria-label="Configuration progress"
      >
        <div className="flex min-w-[520px] items-center justify-center gap-3">
          {BUILD_STEPS.map((step, index) => (
            <div key={step.id} className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => step.path && navigate(step.path)}
                disabled={!step.path}
                aria-current={step.id === activeStep ? 'step' : undefined}
                className={cn(
                  'flex h-9 items-center gap-2 whitespace-nowrap text-body-sm font-medium text-font-muted transition-colors focus-visible:outline-none focus-visible:text-primary disabled:cursor-default',
                  step.id === activeStep && 'font-semibold text-primary',
                  step.complete && step.id !== activeStep && 'text-font-primary',
                  step.path && 'hover:text-font-primary',
                )}
              >
                <span
                  className={cn(
                    'flex size-7 items-center justify-center rounded-full border border-border-control bg-panel font-mono text-label-sm text-font-muted',
                    step.id === activeStep && 'border-primary bg-primary text-primary-foreground',
                    step.complete && step.id !== activeStep && 'border-primary text-primary',
                  )}
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <span>{step.title}</span>
              </button>
              {index < BUILD_STEPS.length - 1 && (
                <span
                  className={cn('w-8 border-t', index < activeIndex ? 'border-primary' : 'border-dashed border-border-control')}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className={cn('overflow-x-auto border-y border-border-soft bg-panel px-4 py-4 md:px-6', className)} aria-label="Configuration progress">
      <div className="flex min-w-[720px] items-start">
        {BUILD_STEPS.map((step, index) => (
          <div key={step.title} className="relative flex-1">
            {index < BUILD_STEPS.length - 1 && <span className={cn('absolute left-8 right-0 top-3.5 h-px', step.complete ? 'bg-primary' : 'bg-border-control')} aria-hidden="true" />}
            <button type="button" onClick={() => step.path && navigate(step.path)} disabled={!step.path} className="group relative z-10 flex w-full items-start gap-3 text-left disabled:cursor-default">
              <span
              className={cn(
                'flex size-7 shrink-0 items-center justify-center rounded-full border bg-panel text-label-sm font-semibold transition-transform group-enabled:group-hover:scale-110',
                step.id === activeStep ? 'border-primary bg-primary text-primary-foreground ring-4 ring-primary/15' : step.complete ? 'border-primary text-primary' : 'border-border-control text-font-muted',
              )}
              aria-hidden="true"
            >
                {step.complete ? <i className="ph ph-check" /> : index + 1}
              </span>
              <span className="min-w-0 bg-panel pr-4"><span className={cn('block text-body-sm font-semibold', step.id === activeStep ? 'text-primary' : 'text-font-primary')}>{step.title}</span><span className="mt-0.5 block truncate text-label-sm text-font-muted">{step.meta}</span></span>
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
