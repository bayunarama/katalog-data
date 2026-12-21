import { HorizontalBuildStepper } from '@/features/agent/workflow/components/HorizontalBuildStepper'
import { useAgentWorkflowStore } from '@/features/agent/workflow/store/useAgentWorkflowStore'
import { cn } from '@/utils/cn'

interface WorkflowToolbarProps {
  className?: string
}

export function WorkflowToolbar({ className }: WorkflowToolbarProps) {
  const nodes = useAgentWorkflowStore((state) => state.nodes)

  return (
    <div className={cn('grid min-h-16 grid-cols-[1fr_auto_1fr] items-center border-b border-border-soft bg-toolbar px-5', className)}>
      <div className="flex justify-self-start items-center gap-2">
        <h2 className="text-body-lg font-semibold text-font-primary">Workflow</h2>
        <i className="ph ph-info text-font-muted" aria-hidden="true" />
      </div>
      <HorizontalBuildStepper activeStep="flow" compact className="min-w-0 justify-self-center" />
      <div className="justify-self-end">
        <span className="font-mono text-label-sm text-font-muted">{nodes.length} nodes · 2 waves</span>
      </div>
    </div>
  )
}
