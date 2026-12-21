import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

const RUNS = [
  { status: 'success', id: 'cb58dd68', event: '9c550870 · v1', duration: '17.8 sec', queued: '12 days ago' },
  { status: 'success', id: '5ed6aa23', event: '9c550870 · v1', duration: '14.5 sec', queued: '12 days ago' },
  { status: 'failed', id: '691ada48', event: '3f805f01 · v1', duration: '—', queued: '12 days ago' },
  { status: 'failed', id: 'e5f568c9', event: 'd103fc87 · v1', duration: '—', queued: '12 days ago' },
] as const

export function RunAnalysisDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button type="button" variant="outline"><i className="ph ph-play" aria-hidden="true" /> Run analysis</Button></DialogTrigger>
      <DialogContent className="w-[calc(100vw-5rem)] max-w-none overflow-hidden rounded-md p-0">
        <header className="flex items-center justify-between border-b border-border-soft px-5 py-4 pr-14"><DialogTitle className="text-h4">Run analysis</DialogTitle><button type="button" className="text-body-sm text-primary hover:text-primary-hover">Open all POV analysis runs</button></header>
        <div className="p-5">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <FilterSelect label="All statuses" />
            <FilterSelect label="All triggers" />
            <span className="ml-auto font-mono text-body-sm text-font-muted">4 runs</span>
          </div>
          <div className="overflow-hidden rounded-md border border-border-soft">
            <div className="grid grid-cols-[150px_150px_190px_200px_150px_150px_minmax(150px,1fr)] bg-toolbar px-5 py-3 font-mono text-label-sm uppercase tracking-wider text-font-muted"><span>Status</span><span>Run</span><span>Pipeline</span><span>Event</span><span>Trigger</span><span>Duration</span><span>Queued</span></div>
            {RUNS.map((run) => <div key={run.id} className="grid grid-cols-[150px_150px_190px_200px_150px_150px_minmax(150px,1fr)] items-center border-t border-border-soft px-5 py-5 text-body-sm"><StatusBadge status={run.status} /><span className="font-mono text-font-primary">{run.id}</span><span><strong className="block font-medium text-font-primary">President of Indonesia</strong><span className="mt-1 block font-mono text-font-muted">pipeline v21</span></span><span className="font-mono text-font-primary">{run.event}</span><span><span className="border border-warning-soft bg-warning-light px-2 py-1 text-warning-bold">● test</span></span><span className="font-mono text-font-primary">{run.duration}</span><span className="text-font-secondary">{run.queued}</span></div>)}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function FilterSelect({ label }: { label: string }) {
  return <button type="button" className="flex h-10 min-w-44 items-center justify-between border border-border-control bg-canvas px-3 text-body-sm text-font-secondary"><span>{label}</span><i className="ph ph-caret-down" aria-hidden="true" /></button>
}

function StatusBadge({ status }: { status: 'success' | 'failed' }) {
  const success = status === 'success'
  return <span className={success ? 'w-fit border border-success-soft bg-success-light px-2 py-1 text-success-bold' : 'w-fit border border-error bg-error-light px-2 py-1 text-error'}>● {success ? 'success' : 'failed'}</span>
}
