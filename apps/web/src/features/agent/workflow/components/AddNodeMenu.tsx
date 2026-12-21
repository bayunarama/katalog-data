import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { TWorkflowBranch, TWorkflowNodeColor, TWorkflowNodeType } from '@/features/agent/workflow/types/agent-workflow.types'
import { cn } from '@/utils/cn'

type TAddableNodeType = TWorkflowNodeType

interface AddNodeMenuProps {
  targetNodeId?: string
  targetNodeTitle?: string
  branch?: TWorkflowBranch
  edgeId?: string
  onInsert?: (targetNodeId: string, position: 'before' | 'after', type: TAddableNodeType, color: TWorkflowNodeColor, branch?: TWorkflowBranch, edgeId?: string) => void
  onAdd?: (type: TAddableNodeType, color: TWorkflowNodeColor) => void
  triggerLabel?: string
  className?: string
}

const NODE_OPTIONS: Array<{
  type: TAddableNodeType
  label: string
  description: string
  icon: string
}> = [
  { type: 'question', label: 'Question', description: 'Add an AI question to the workflow.', icon: 'question' },
  { type: 'decision', label: 'Decision models', description: 'Choose an outcome using a decision model.', icon: 'git-branch' },
  { type: 'condition', label: 'Condition', description: 'Create conditional workflow branches.', icon: 'funnel' },
]

const COLOR_OPTIONS: Array<{ color: TWorkflowNodeColor; label: string; className: string }> = [
  { color: 'cyan', label: 'Cyan', className: 'bg-primary' },
  { color: 'green', label: 'Green', className: 'bg-status-success-text' },
  { color: 'amber', label: 'Amber', className: 'bg-status-warning-text' },
  { color: 'neutral', label: 'Neutral', className: 'bg-font-secondary' },
]

export function AddNodeMenu({ targetNodeId, targetNodeTitle, branch = 'default', edgeId, onInsert, onAdd, triggerLabel, className }: AddNodeMenuProps) {
  const addNode = (type: TAddableNodeType, color: TWorkflowNodeColor) => {
    if (targetNodeId && onInsert) onInsert(targetNodeId, 'after', type, color, branch, edgeId)
    else onAdd?.(type, color)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="secondary"
          size={triggerLabel ? 'sm' : 'icon'}
          className={cn(triggerLabel ? '' : 'size-9 rounded-full border-border-control bg-item-active', className)}
          aria-label={targetNodeTitle ? `Add a node after ${targetNodeTitle}` : 'Add a new node'}
        >
          <i className={cn('ph ph-plus', triggerLabel ? '' : 'text-body-lg')} aria-hidden="true" />
          {triggerLabel}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="bottom"
        align="center"
        sideOffset={10}
        className="w-80 rounded-md border-border-control bg-panel p-2"
      >
        <DropdownMenuLabel className="px-3 py-2 font-mono text-label-sm font-semibold uppercase tracking-wider text-font-muted">
          Add node
        </DropdownMenuLabel>
        {NODE_OPTIONS.map((option) => (
          <DropdownMenuSub key={option.type}>
            <DropdownMenuSubTrigger className="gap-3 rounded-sm px-3 py-3 focus:bg-item-active data-[state=open]:bg-item-active">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-border-default bg-item-active text-primary">
                <i className={`ph ph-${option.icon} text-body-lg`} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-body-md font-medium text-font-primary">{option.label}</span>
                <span className="block truncate text-body-sm text-font-secondary">{option.description}</span>
              </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="w-44 rounded-md border-border-control bg-panel p-2">
              <DropdownMenuLabel className="px-2 py-1.5 font-mono text-label-sm uppercase tracking-wider text-font-muted">
                Choose color
              </DropdownMenuLabel>
              {COLOR_OPTIONS.map((colorOption) => (
                <DropdownMenuItem
                  key={colorOption.color}
                  className="gap-3 rounded-sm px-2 py-2 text-body-md focus:bg-item-active"
                  onSelect={() => addNode(option.type, colorOption.color)}
                >
                  <span className={cn('size-3 rounded-full', colorOption.className)} aria-hidden="true" />
                  {colorOption.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
