import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { HorizontalBuildStepper } from '@/features/agent/workflow/components/HorizontalBuildStepper'
import { cn } from '@/utils/cn'

const FRAMEWORKS = [
  { code: 'risk_analysis', name: 'Risk Analysis', description: 'Analyzes, calculates, and classifies the level of risk for each event.' },
  { code: 'coa', name: 'Course of Actions', description: 'Identifies possible responses and recommended courses of action.' },
  { code: 'public_perception', name: 'Public Perception', description: 'Maps public perception of the issue and its potential impact.' },
  { code: 'disaster_type', name: 'Disaster Type Classification', description: 'Determines the main disaster type discussed in an event.' },
  { code: 'disaster_impact', name: 'Impact and Emergency Needs', description: 'Records reported impacts and urgent needs from each event.' },
  { code: 'response_phase', name: 'Disaster Response Phase', description: 'Determines the current phase of an ongoing disaster response.' },
  { code: 'hydromet_monitoring', name: 'Hydrometeorological Monitoring', description: 'Monitors hydrometeorological disasters throughout Indonesia.' },
]

interface FrameworkWorkspacePanelProps {
  activeStep: 'source' | 'flow'
}

export function FrameworkWorkspacePanel({ activeStep }: FrameworkWorkspacePanelProps) {
  const [selected, setSelected] = useState<Record<string, boolean>>({ risk_analysis: true, coa: true })

  return <>
    <div className="mt-4 grid min-h-16 grid-cols-[1fr_auto_1fr] items-center rounded-t-md border border-border-soft bg-toolbar px-5"><h2 className="justify-self-start text-body-lg font-semibold text-font-primary">Framework workspace</h2><HorizontalBuildStepper activeStep={activeStep} compact className="min-w-0 justify-self-center" /><span aria-hidden="true" /></div>
    <section className="grid min-h-[560px] overflow-hidden rounded-b-md border border-t-0 border-border-soft bg-canvas xl:grid-cols-[minmax(0,1fr)_340px]">
      <div className="min-w-0 border-r border-border-soft">
        <header className="border-b border-border-soft px-5 py-4">
          <p className="text-body-sm text-font-secondary">Analyses that agents may run; each framework writes to its table in step 3.</p>
        </header>
        <div>
          {FRAMEWORKS.map((framework) => {
            const active = Boolean(selected[framework.code])
            return (
              <button
                key={framework.code}
                type="button"
                onClick={() => setSelected((current) => ({ ...current, [framework.code]: !current[framework.code] }))}
                className={cn('grid w-full grid-cols-[28px_minmax(190px,0.85fr)_minmax(240px,1.7fr)] items-center gap-4 border-b border-border-soft px-5 py-4 text-left transition-colors hover:bg-item-active', active && 'bg-item-active')}
              >
                <span className={cn('flex size-6 items-center justify-center rounded-sm border border-border-control text-primary', active && 'border-primary bg-primary text-primary-foreground')}>
                  {active && <i className="ph ph-check" aria-hidden="true" />}
                </span>
                <span className={cn('truncate font-mono text-body-md font-semibold', active ? 'text-primary' : 'text-font-primary')}>{framework.code}</span>
                <span className="min-w-0"><strong className="block truncate text-body-md text-font-primary">{framework.name}</strong><span className="mt-1 block truncate text-body-sm text-font-muted">{framework.description}</span></span>
              </button>
            )
          })}
        </div>
      </div>
      <aside className="flex min-h-0 flex-col">
        <header className="flex items-center justify-between border-b border-border-soft px-5 py-4"><h2 className="font-mono text-label-md font-semibold uppercase tracking-wider text-font-muted">AI assistant</h2><i className="ph ph-sparkle text-primary" aria-hidden="true" /></header>
        <p className="border-b border-border-soft px-5 py-4 text-body-sm text-font-muted"><i className="ph ph-lightning mr-2" aria-hidden="true" />Quick suggestions are unavailable: the embedding service is unavailable right now.</p>
        <div className="p-5"><Button variant="outline" className="h-auto w-full items-start justify-start gap-3 whitespace-normal border-primary px-4 py-3 text-primary"><i className="ph ph-sparkle mt-0.5 shrink-0 text-body-lg" aria-hidden="true" /><span className="min-w-0 flex-1 text-left"><span className="block text-body-md font-semibold leading-tight">Fill with AI</span><span className="mt-1 block text-label-sm font-normal leading-relaxed text-font-secondary">Reads the selected categories and framework workspace</span></span></Button><p className="mt-3 text-body-sm text-font-muted">Suggestions appear here with their reasoning; accepted suggestions are checked in the catalog.</p></div>
        <div className="mt-auto flex justify-end border-t border-border-soft p-4"><Button variant="outline" size="sm">Continue to workflow <i className="ph ph-arrow-right" aria-hidden="true" /></Button></div>
      </aside>
    </section>
  </>
}
