import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { TWorkflowNode } from '@/features/agent/workflow/types/agent-workflow.types'
import { cn } from '@/utils/cn'

interface NodeInspectorProps {
  node: TWorkflowNode
  onClose: () => void
  className?: string
}

export function NodeInspector({ node, onClose, className }: NodeInspectorProps) {
  return (
    <aside className={cn('border border-border-control bg-panel p-4 shadow-none', className)} aria-label={`Detail node ${node.title}`}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-label-sm font-semibold tracking-wider text-primary">{node.eyebrow}</p>
          <h3 className="mt-1 text-body-lg font-semibold text-font-primary">{node.title}</h3>
        </div>
        <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Tutup detail node">
          <i className="ph ph-x text-base" aria-hidden="true" />
        </Button>
      </div>
      <div className="space-y-3 border-t border-border-soft pt-3">
        <div>
          <p className="text-label-sm text-font-muted">Tipe node</p>
          <p className="mt-1 text-body-sm text-font-primary">{node.type}</p>
        </div>
        <div>
          <p className="text-label-sm text-font-muted">Configuration</p>
          <p className="mt-1 text-body-sm text-font-secondary">Klik node lain di workspace untuk berpindah konfigurasi.</p>
        </div>
        {node.tags && (
          <div className="flex flex-wrap gap-1.5">
            {node.tags.map((tag) => <Badge key={tag} variant="neutral" className="rounded-sm font-mono">{tag}</Badge>)}
          </div>
        )}
      </div>
    </aside>
  )
}
