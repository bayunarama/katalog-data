import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { PerfectScrollArea } from '@/components/wrappers/PerfectScrollArea'

interface OrchestratorChatPanelProps {
  open: boolean
  onClose: () => void
}

export function OrchestratorChatPanel({ open, onClose }: OrchestratorChatPanelProps) {
  const [message, setMessage] = useState('')
  if (!open) return null

  return (
    <aside data-workflow-interactive onWheel={(event) => event.stopPropagation()} onTouchMove={(event) => event.stopPropagation()} className="fixed bottom-4 right-4 top-4 z-50 flex w-[420px] max-w-[calc(100%-2rem)] flex-col overflow-hidden rounded-md border border-border-control bg-panel shadow-lg">
      <header className="flex items-center gap-3 border-b border-border-soft px-4 py-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-primary bg-accent-dark text-primary"><i className="ph ph-sparkle text-h4" aria-hidden="true" /></span>
        <div className="min-w-0 flex-1"><h2 className="text-body-lg font-semibold text-font-primary">Orchestrator</h2><p className="truncate text-body-sm text-font-muted">Suggestions for sources, agents, workflow, and output</p></div>
        <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="Close orchestrator chat"><i className="ph ph-x" aria-hidden="true" /></Button>
      </header>

      <div className="min-h-0 flex-1 overflow-hidden">
        <PerfectScrollArea className="h-full" options={{ wheelPropagation: false, suppressScrollX: true }}>
          <div className="space-y-4 p-4">
            <ChatCard role="Orchestrator" meta="completed · 6m 33s" tone="system">
              The administrator request is narrow: add a confidence_score column (smallint, 1–100) to the risk_analysis table. No other agents need to change.
              <ChangePackage items={[['2', 'risk-response'], ['3', 'Schema proposal #4 · v2']]} />
            </ChatCard>
            <ChatCard role="Admin" meta="Oct 20, 2026, 16:09" tone="admin">Create a new agent for testing and connect it after risk-response.</ChatCard>
            <ChatCard role="Orchestrator" meta="completed · 18s" tone="system">
              I created a focused proposal for a test agent, preserving the current risk-response configuration and output schema.
              <ChangePackage items={[['2', 'test-agent'], ['3', 'Workflow proposal · v3']]} />
            </ChatCard>
          </div>
        </PerfectScrollArea>
      </div>

      <div className="border-t border-border-soft bg-toolbar p-3">
        <div className="rounded-md border border-border-control bg-panel p-3">
          <div className="mb-2 flex"><span className="flex items-center gap-2 rounded-sm bg-accent-dark px-3 py-1.5 text-label-sm text-font-primary">About: Workflow <button type="button" aria-label="Remove context"><i className="ph ph-x text-font-muted" /></button></span></div>
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Reply to orchestrator: change agent assignment, prompt, or table..." className="min-h-20 w-full resize-none bg-transparent py-2 text-body-sm text-font-primary outline-none placeholder:text-font-disabled" />
          <div className="flex items-center justify-between gap-3"><button type="button" className="flex items-center gap-2 text-body-sm font-medium text-font-secondary hover:text-font-primary"><i className="ph ph-tray" aria-hidden="true" />Example event</button><div className="flex items-center gap-3"><span className="text-label-sm text-font-muted">Ctrl+Enter to send</span><Button type="button" size="sm" disabled={!message.trim()}><i className="ph ph-paper-plane-tilt" aria-hidden="true" />Send</Button></div></div>
        </div>
      </div>
    </aside>
  )
}

function ChatCard({ role, meta, tone, children }: { role: string; meta: string; tone: 'admin' | 'system'; children: React.ReactNode }) {
  return <article className={tone === 'admin' ? 'ml-8 rounded-md border border-primary bg-accent-dark p-4' : 'rounded-md border border-border-soft bg-item-active p-4'}><div className="mb-3 flex flex-wrap items-center gap-2 text-body-sm text-font-muted"><i className={tone === 'admin' ? 'ph ph-user' : 'ph ph-robot'} aria-hidden="true" /><span>{role}</span><span>· {meta}</span></div><div className="text-body-sm leading-relaxed text-font-primary">{children}</div></article>
}

function ChangePackage({ items }: { items: Array<[string, string]> }) {
  return <div className="mt-4 border-t border-border-soft pt-3"><p className="mb-2 font-mono text-label-sm uppercase tracking-wider text-font-muted">Change package</p><div className="space-y-2">{items.map(([number, label]) => <div key={label} className="flex items-center gap-2"><span className="flex size-6 items-center justify-center rounded-full bg-primary font-mono text-label-sm text-primary-foreground">{number}</span><span className="font-mono text-body-sm text-primary">{label}</span></div>)}</div></div>
}
