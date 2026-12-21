import type { PointerEvent as ReactPointerEvent } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { TWorkflowNode, TWorkflowNodeColor } from '@/features/agent/workflow/types/agent-workflow.types'
import { cn } from '@/utils/cn'

const NODE_BORDER_CLASSES: Record<TWorkflowNodeColor, string> = {
  cyan: 'border-primary',
  green: 'border-status-success-text',
  amber: 'border-status-warning-text',
  neutral: 'border-font-secondary',
}

const NODE_TEXT_CLASSES: Record<TWorkflowNodeColor, string> = {
  cyan: 'text-primary',
  green: 'text-status-success-text',
  amber: 'text-status-warning-text',
  neutral: 'text-font-secondary',
}

interface WorkflowNodeProps {
  node: TWorkflowNode
  hasInput: boolean
  selected: boolean
  onSelect: (nodeId: string) => void
  onOpen: (nodeId: string) => void
  onInsert: (nodeId: string, position: 'before' | 'after') => void
  onRemove: (nodeId: string) => void
  onToggle: (nodeId: string) => void
  onAddBranchLine: (nodeId: string) => void
  onConnectStart: (event: ReactPointerEvent<HTMLButtonElement>, nodeId: string) => void
  onDragStart: (event: ReactPointerEvent<HTMLButtonElement>, nodeId: string) => void
  className?: string
}

export function WorkflowNode({ node, hasInput, selected, onSelect, onOpen, onInsert, onRemove, onToggle, onAddBranchLine, onConnectStart, onDragStart, className }: WorkflowNodeProps) {
  return (
    <div className={cn('group relative shrink-0 py-8', className)}>
      <span
        data-input-node-id={node.id}
        className={cn('absolute left-0 top-1/2 z-30 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-item-active transition-all hover:scale-125 hover:border-primary', hasInput ? 'border-border-control' : 'border-font-muted')}
        aria-label={`Input ${node.title}`}
      />
      <button
        type="button"
        className="absolute right-0 top-1/2 z-30 size-5 translate-x-1/2 -translate-y-1/2 cursor-crosshair rounded-full border-2 border-border-control bg-item-active transition-all hover:scale-125 hover:border-primary hover:bg-primary"
        onPointerDown={(event) => onConnectStart(event, node.id)}
        onClick={() => onAddBranchLine(node.id)}
        aria-label={`Klik untuk menambah cabang atau tarik koneksi dari ${node.title}`}
      />
      <div className="pointer-events-none absolute left-1/2 top-0 z-20 flex -translate-x-1/2 items-center border border-border-control bg-panel p-1 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
        <Button type="button" variant="ghost" size="icon" onClick={() => onSelect(node.id)} aria-label={`Run ${node.title}`}>
          <i className="ph-fill ph-play" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => onToggle(node.id)} aria-label={node.enabled === false ? `Enable ${node.title}` : `Disable ${node.title}`}>
          <i className={cn('ph ph-power', node.enabled === false ? 'text-font-disabled' : 'text-font-primary')} aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => onRemove(node.id)} aria-label={`Delete ${node.title}`}>
          <i className="ph ph-trash" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => onInsert(node.id, 'after')} aria-label={`Add an agent after ${node.title}`}>
          <i className="ph ph-sparkle" aria-hidden="true" />
        </Button>
        <Button type="button" variant="ghost" size="icon" onClick={() => onSelect(node.id)} aria-label={`Open ${node.title} details`}>
          <i className="ph-bold ph-dots-three" aria-hidden="true" />
        </Button>
      </div>

      <Button
        type="button"
        variant="outline"
        aria-pressed={selected}
        aria-label={`Select node ${node.title}`}
        onPointerDown={(event) => onDragStart(event, node.id)}
        onClick={() => onOpen(node.id)}
        className={cn(
          'h-auto min-h-28 w-64 cursor-grab touch-none select-none flex-col items-stretch justify-start gap-2 rounded-lg border-border-control px-4 py-4 text-left font-normal active:cursor-grabbing',
          'hover:border-primary hover:bg-item-active focus-visible:ring-2 focus-visible:ring-ring',
          node.type === 'event' ? 'bg-event-node' : 'bg-agent-node',
          node.enabled === false && 'opacity-50',
          selected && 'border-primary ring-1 ring-primary',
          NODE_BORDER_CLASSES[node.color],
        )}
      >
        <span className="flex items-center gap-2 font-mono text-label-sm font-semibold tracking-wider text-font-muted">
          <i className={cn(`ph ph-${node.icon} text-base`, NODE_TEXT_CLASSES[node.color])} aria-hidden="true" />
          {node.eyebrow}
        </span>
        <span className="text-body-lg font-semibold text-font-primary">{node.title}</span>
        {node.type === 'condition' && (
          <span className="mt-1 flex flex-col border-t border-border-default font-mono text-body-sm">
            <span className="flex items-center gap-3 border-b border-border-soft py-2">
              <Badge variant="neutral" className="min-w-12 justify-center rounded-sm border-accent-outline bg-accent-dark text-primary">
                IF
              </Badge>
              <span className="text-font-secondary">? . ? ≥</span>
            </span>
            <span className="flex items-center gap-3 pt-2">
              <Badge variant="neutral" className="min-w-12 justify-center rounded-sm border-accent-outline bg-accent-dark text-primary">
                ELSE
              </Badge>
              <span className="text-font-secondary">otherwise</span>
            </span>
          </span>
        )}
        {node.meta && <span className="text-body-sm text-font-secondary">{node.meta}</span>}
        {node.tags && (
          <span className="flex flex-wrap gap-1.5">
            {node.tags.map((tag) => (
              <Badge key={tag} variant="neutral" className="rounded-sm font-mono text-label-sm">
                {tag}
              </Badge>
            ))}
          </span>
        )}
      </Button>
    </div>
  )
}
