import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PerfectScrollArea } from '@/components/wrappers/PerfectScrollArea'
import { EventBrowserDialog } from '@/features/agent/components/EventBrowserDialog'
import { AgentSettingsDialog } from '@/features/agent/components/AgentSettingsDialog'
import { RunAnalysisDialog } from '@/features/agent/components/RunAnalysisDialog'
import { WorkflowCanvas } from '@/features/agent/workflow/components/WorkflowCanvas'
import { WorkflowToolbar } from '@/features/agent/workflow/components/WorkflowToolbar'
import { useAgentWorkflowStore } from '@/features/agent/workflow/store/useAgentWorkflowStore'
import { cn } from '@/utils/cn'

interface AgentWorkflowFeatureProps {
  className?: string
}

export function AgentWorkflowFeature({ className }: AgentWorkflowFeatureProps) {
  const nodes = useAgentWorkflowStore((state) => state.nodes)
  const dirty = useAgentWorkflowStore((state) => state.dirty)
  const discardChanges = useAgentWorkflowStore((state) => state.discardChanges)
  const saveChanges = useAgentWorkflowStore((state) => state.saveChanges)

  const selectReleaseTarget = () => {
    const target = nodes[nodes.length - 1]
    if (target) selectNode(target.id)
  }

  return (
    <div className={cn('h-full min-h-0 w-full overflow-hidden bg-app text-font-primary', className)}>
      <PerfectScrollArea className="h-full" options={{ wheelPropagation: false }}>
        <div className="flex min-h-full flex-col">
          <header className="flex min-h-14 items-center justify-between border-b border-border-soft px-4 md:px-6">
            <div className="flex items-center gap-2 text-body-sm">
              <span className="text-font-muted">Configuration</span>
              <span className="text-font-disabled">/</span>
              <span className="font-medium text-font-primary">POV & agent</span>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <Badge variant="success" className="gap-1 border border-success-soft bg-success-light text-success-bold">
                <i className="ph-fill ph-circle text-label-sm" aria-hidden="true" /> engine active
              </Badge>
              <span className="flex size-8 items-center justify-center rounded-full bg-accent-dark text-primary">A</span>
              <div className="leading-tight">
                <p className="text-body-sm text-font-primary">Administrator</p>
                <p className="text-label-sm text-font-muted">Default</p>
              </div>
              <Badge variant="outline" className="border-primary-soft bg-accent-dark text-primary">superadmin</Badge>
            </div>
          </header>

          <main className="flex flex-1 flex-col px-6 py-5">
            <section className="mb-5 min-h-20">
              <p className="mb-3 text-body-sm text-font-muted">← POV &amp; agent</p>
              <div className="flex items-center gap-3">
                <h1 className="text-h3 font-semibold">President of Indonesia</h1>
                <Badge variant="outline">draft</Badge>
              </div>
            </section>

            <div className="flex min-h-12 w-full flex-wrap items-center justify-end gap-3">
              <div className="ml-auto flex shrink-0 flex-wrap items-center justify-end gap-2"><AgentSettingsDialog /><EventBrowserDialog /><RunAnalysisDialog /><Button type="button" onClick={selectReleaseTarget}>Test &amp; release</Button></div>
            </div>

            <section className="mt-4 flex min-h-96 flex-1 flex-col">
              <div className="flex min-h-96 flex-1 flex-col overflow-hidden rounded-md border border-border-soft">
                <WorkflowToolbar />
                <WorkflowCanvas />
              </div>
              <footer className="mt-3 flex min-h-16 flex-col gap-3 border border-border-soft bg-panel px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-body-sm text-font-secondary">
                  {dirty ? 'Unsaved changes · draft v21' : 'No changes · draft v21'}
                </p>
                <div className="flex items-center gap-2">
                  <Button type="button" variant="outline" disabled={!dirty} onClick={discardChanges}>Cancel</Button>
                  <Button type="button" disabled={!dirty} onClick={saveChanges}>Save workflow</Button>
                </div>
              </footer>
            </section>
          </main>
        </div>
      </PerfectScrollArea>
    </div>
  )
}
