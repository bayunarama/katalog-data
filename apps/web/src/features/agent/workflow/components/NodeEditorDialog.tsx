import { useState } from 'react'
import type { ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import type { TWorkflowNode } from '@/features/agent/workflow/types/agent-workflow.types'
import { cn } from '@/utils/cn'

interface NodeEditorDialogProps {
  node: TWorkflowNode | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onRemove: (nodeId: string) => void
}

export function NodeEditorDialog({ node, open, onOpenChange, onRemove }: NodeEditorDialogProps) {
  const [tab, setTab] = useState<'parameters' | 'settings'>('parameters')
  const [advancedOpen, setAdvancedOpen] = useState(true)
  const [output, setOutput] = useState<string | null>(null)

  if (!node) return null

  const remove = () => {
    onRemove(node.id)
    onOpenChange(false)
  }
  const execute = () => setOutput(JSON.stringify({ status: 'success', node: node.title, executedAt: new Date().toISOString() }, null, 2))
  const isQuestion = node.type === 'question'
  const modalEyebrow = isQuestion ? 'AI QUESTION' : node.eyebrow
  const modalTitle = isQuestion ? 'Question' : node.title
  const modalIcon = isQuestion ? 'question' : node.icon

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex h-[calc(100dvh-48px)] max-h-[860px] w-[min(1500px,calc(100vw-48px))] max-w-none flex-col overflow-hidden rounded-lg border-border-control bg-panel p-0 shadow-lg"
        onWheelCapture={(event) => event.stopPropagation()}
      >
        <DialogTitle className="sr-only">Configure {node.title}</DialogTitle>
        <DialogDescription className="sr-only">Configure workflow node parameters and settings.</DialogDescription>

        <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border-soft px-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border-soft bg-item-active">
            <i className={cn(`ph ph-${modalIcon} text-heading-sm`, node.color === 'cyan' ? 'text-primary' : 'text-font-secondary')} aria-hidden="true" />
          </span>
          <div className="min-w-0"><span className="font-mono text-label-sm uppercase tracking-wider text-font-muted">{modalEyebrow}</span><h2 className="truncate text-body-lg font-semibold text-font-primary">{modalTitle}</h2></div>
          <span className="ml-auto mr-10 text-body-sm text-font-secondary">Docs <i className="ph ph-arrow-square-out" aria-hidden="true" /></span>
        </header>

        <div className="grid min-h-0 flex-1 grid-cols-[28%_44%_28%] overflow-hidden">
          <InputPanel />

          <section className="scrollbar-thin min-h-0 min-w-0 overflow-y-auto overscroll-contain border-r border-border-control bg-panel text-body-sm [scrollbar-gutter:stable] [&_input]:!h-10 [&_input]:text-body-sm [&_select]:!h-10 [&_select]:text-body-sm [&_textarea]:!min-h-20 [&_textarea]:text-body-sm">
            <div className="sticky top-0 z-20 flex h-12 items-center border-b border-border-soft bg-panel px-5">
              <button type="button" onClick={() => setTab('parameters')} className={cn('h-full border-b-2 px-1 text-body-sm font-semibold', tab === 'parameters' ? 'border-primary text-primary' : 'border-transparent text-font-secondary')}>Parameters</button>
              <button type="button" onClick={() => setTab('settings')} className={cn('ml-7 h-full border-b-2 px-1 text-body-sm font-semibold', tab === 'settings' ? 'border-primary text-primary' : 'border-transparent text-font-secondary')}>Settings</button>
              <Button type="button" size="sm" className="ml-auto" onClick={execute}><i className="ph ph-flask" aria-hidden="true" /> Execute step</Button>
            </div>
            <div className="px-6 py-5">
              {tab === 'settings' ? <SettingsPanel /> : node.type === 'agent' ? <AgentParameters node={node} /> : <NodeParameters node={node} onRemove={remove} />}
            </div>
            {!isQuestion && <footer className="border-t border-border-soft px-6 py-4">
              <button type="button" className="flex w-full items-center gap-2 py-1.5 text-left text-body-md font-semibold text-font-secondary hover:text-font-primary" onClick={() => setAdvancedOpen((current) => !current)}>
                <i className={cn('ph ph-caret-right transition-transform', advancedOpen && 'rotate-90')} aria-hidden="true" /> Advanced settings
              </button>
              {advancedOpen && (
                <div className="mt-3 space-y-3">
                  <label className="block text-body-md font-medium text-font-primary">
                    <span className="mb-3 flex items-center gap-2">Code <i className="ph ph-info text-body-lg text-font-muted" aria-hidden="true" /></span>
                    <input
                      className="w-full rounded-md border border-border-control bg-canvas px-3 font-mono text-font-primary outline-none transition-colors focus:border-primary"
                      defaultValue={node.id.replaceAll('-', '_')}
                    />
                  </label>
                  <p className="text-body-sm leading-relaxed text-font-muted">
                    Other steps can access the output as <span className="font-mono">nodes.{node.id.replaceAll('-', '_')}.&lt;framework&gt;</span>.
                  </p>
                </div>
              )}
              <Button type="button" variant="ghost" size="sm" className="mt-4 px-0 text-error hover:bg-transparent hover:text-error" onClick={remove}><i className="ph ph-trash" aria-hidden="true" /> Remove from workflow</Button>
            </footer>}
          </section>

          <OutputPanel output={output} onExecute={execute} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

function InputPanel() {
  const [view, setView] = useState<'schema' | 'table' | 'json'>('schema')
  const fields = ['event_id', 'timestamp', 'source', 'severity', 'category', 'content']
  return (
    <section className="flex min-h-0 min-w-0 flex-col border-r border-border-control bg-canvas">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border-soft px-5">
        <h3 className="font-mono text-label-md font-semibold uppercase tracking-[0.18em] text-font-muted">Input</h3>
        <DataViewTabs value={view} onChange={setView} />
      </div>
      <div className="scrollbar-thin h-0 flex-1 space-y-4 overflow-y-scroll overscroll-contain p-5 [scrollbar-gutter:stable]">
        <div className="flex items-center gap-3 text-body-md font-medium text-font-primary"><i className="ph ph-caret-down text-font-muted" aria-hidden="true" /><span className="flex size-8 items-center justify-center rounded-md border border-border-soft bg-item-active"><i className="ph ph-lightning" aria-hidden="true" /></span>Event payload<span className="ml-auto text-body-sm text-font-muted">1 item</span></div>
        {view === 'schema' && fields.map((field, index) => <div key={field} className="grid grid-cols-[100px_1fr] gap-3 border-b border-border-soft pb-3 text-body-sm"><span className="font-mono text-font-muted">{field}</span><span className="truncate text-font-secondary">{index === 1 ? new Date().toISOString() : `${field}_value`}</span></div>)}
        {view === 'table' && <div className="overflow-hidden rounded-md border border-border-soft"><table className="w-full text-left text-body-sm"><thead className="bg-item-active text-font-muted"><tr><th className="px-3 py-2">Field</th><th className="px-3 py-2">Value</th></tr></thead><tbody>{fields.map((field) => <tr key={field} className="border-t border-border-soft"><td className="px-3 py-2 font-mono">{field}</td><td className="px-3 py-2 text-font-secondary">{field}_value</td></tr>)}</tbody></table></div>}
        {view === 'json' && <pre className="overflow-auto rounded-md border border-border-soft bg-item-active p-4 font-mono text-body-sm text-font-secondary">{JSON.stringify(Object.fromEntries(fields.map((field) => [field, `${field}_value`])), null, 2)}</pre>}
      </div>
    </section>
  )
}

function OutputPanel({ output, onExecute }: { output: string | null; onExecute: () => void }) {
  const [view, setView] = useState<'schema' | 'table' | 'json'>('json')
  const content = output
    ? view === 'json'
      ? <pre className="h-full w-full overflow-auto rounded-md border border-border-soft bg-item-active p-4 font-mono text-body-sm text-font-secondary">{output}</pre>
      : view === 'table'
        ? <div className="w-full overflow-hidden rounded-md border border-border-soft"><table className="w-full text-left text-body-sm"><thead className="bg-item-active"><tr><th className="px-3 py-2">Status</th><th className="px-3 py-2">Node</th></tr></thead><tbody><tr className="border-t border-border-soft"><td className="px-3 py-2 text-status-success-text">success</td><td className="px-3 py-2 text-font-secondary">workflow node</td></tr></tbody></table></div>
        : <div className="w-full space-y-3 rounded-md border border-border-soft p-4 text-body-sm"><p><span className="font-mono text-font-muted">status</span> · string</p><p><span className="font-mono text-font-muted">node</span> · string</p><p><span className="font-mono text-font-muted">executedAt</span> · datetime</p></div>
    : <div className="text-center"><i className="ph ph-arrow-line-right text-heading-lg text-font-muted" aria-hidden="true" /><p className="mt-4 text-body-lg font-semibold text-font-primary">No output yet</p><p className="mt-2 text-body-sm text-font-muted">Execute the node to view its output.</p><Button type="button" variant="outline" className="mt-5" onClick={onExecute}>Execute step</Button></div>

  return (
    <section className="flex min-h-0 min-w-0 flex-col bg-canvas">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-border-soft px-5"><h3 className="font-mono text-label-md font-semibold uppercase tracking-[0.18em] text-font-muted">Output</h3><DataViewTabs value={view} onChange={setView} /></div>
      <div className="scrollbar-thin flex h-0 flex-1 items-center justify-center overflow-auto overscroll-contain p-5 [scrollbar-gutter:stable]">
        {content}
      </div>
    </section>
  )
}

function DataViewTabs({ value, onChange }: { value: 'schema' | 'table' | 'json'; onChange: (value: 'schema' | 'table' | 'json') => void }) {
  return <div className="flex rounded-md bg-item-active p-1">{(['schema', 'table', 'json'] as const).map((item) => <Button key={item} type="button" size="sm" variant={value === item ? 'secondary' : 'ghost'} className="h-8 px-3 capitalize" onClick={() => onChange(item)}>{item}</Button>)}</div>
}

function AgentParameters({ node }: { node: TWorkflowNode }) {
  return (
    <div className="space-y-7">
      <NumberedSection number="1" title="Agent">
        <select className="w-full rounded-md border border-border-control bg-canvas px-3 font-medium text-font-primary">
          <option>{node.title}</option>
          <option>policy-monitor</option>
          <option>narrative-analysis</option>
        </select>
      </NumberedSection>

      <NumberedSection number="2" title="Capabilities" info>
        <div className="mb-5 flex flex-wrap gap-2">
          {(node.tags ?? ['risk_analysis', 'coa']).map((tag) => <Badge key={tag} variant="neutral" className="rounded-sm px-3 py-2 font-mono text-body-sm">{tag}</Badge>)}
        </div>
        <Button type="button" variant="outline" size="lg">
          Edit &amp; test agent <i className="ph ph-arrow-square-out" aria-hidden="true" />
        </Button>
      </NumberedSection>

      <NumberedSection number="3" title="Continue to" info>
        <p className="text-body-lg text-font-muted">stop here</p>
      </NumberedSection>
    </div>
  )
}

function NodeParameters({ node, onRemove }: { node: TWorkflowNode; onRemove: () => void }) {
  if (node.type === 'event') return <EventParameters />
  if (node.type === 'question') return <QuestionParameters onRemove={onRemove} />
  if (node.type === 'decision') return (
    <div className="space-y-8">
      <NumberedSection number="1" title="Decision model"><select className="h-12 w-full rounded-md border border-border-control bg-canvas px-4 text-font-primary"><option>Weighted scoring</option><option>Rule based</option><option>LLM judge</option></select></NumberedSection>
      <NumberedSection number="2" title="Confidence threshold" info><input className="h-12 w-full rounded-md border border-border-control bg-canvas px-4 text-font-primary" defaultValue="0.80" /></NumberedSection>
      <NumberedSection number="3" title="Instructions"><Textarea className="min-h-32 bg-canvas" defaultValue="Compare the alternatives and choose the lowest-risk decision." /></NumberedSection>
    </div>
  )
  return <ConditionParameters />
}

const EVENT_FIELDS = [
  'title', 'summary', 'five_w_one_h', 'entities', 'relation_extraction', 'emotion', 'sentiment',
  'tags', 'media_tags', 'domains', 'statistics', 'members', 'status', 'published_at', 'created_at',
  'updated_at', 'categories',
]

const MEMBER_FIELDS = [
  'summary', 'event', 'actors', 'locations', 'event_time', 'numbers', 'visible_text',
  'similarity_score', 'is_leader',
]

function EventParameters() {
  const [memberCount, setMemberCount] = useState(3)

  return (
    <div className="space-y-7">
      <NumberedSection number="1" title="Event data" info>
        <FieldChips fields={EVENT_FIELDS} />
      </NumberedSection>

      <NumberedSection number="2" title="Member data" info>
        <FieldChips fields={MEMBER_FIELDS} />
      </NumberedSection>

      <NumberedSection number="3" title="Member count" info>
        <div className="grid grid-cols-5 overflow-hidden rounded-md border border-border-soft bg-canvas">
          {[1, 2, 3, 4, 5].map((count) => (
            <button
              key={count}
              type="button"
              className={cn(
                'relative h-10 text-body-sm text-font-secondary transition-colors hover:bg-item-active hover:text-font-primary',
                memberCount === count && 'bg-item-active font-semibold text-font-primary after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:bg-primary',
              )}
              onClick={() => setMemberCount(count)}
            >
              {count}
            </button>
          ))}
        </div>
      </NumberedSection>

      <NumberedSection number="4" title="Continue to" info>
        <div className="flex flex-wrap gap-3">
          <div className="flex h-10 min-w-44 items-center justify-between gap-3 rounded-md border border-border-control bg-item-active px-3 font-mono text-body-sm font-semibold text-font-primary">
            risk-response
            <button type="button" className="text-font-muted hover:text-font-primary" aria-label="Remove risk-response connection"><i className="ph ph-x" aria-hidden="true" /></button>
          </div>
          <SelectControl className="h-10 w-56"><option>+ Connect…</option><option>Agent</option><option>Decision model</option><option>Condition</option></SelectControl>
        </div>
      </NumberedSection>

    </div>
  )
}

function FieldChips({ fields }: { fields: string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {fields.map((field) => <Badge key={field} variant="neutral" className="rounded-full border border-border-control bg-canvas px-3 py-1.5 font-mono text-label-sm font-normal text-font-secondary shadow-inner">{field}</Badge>)}
    </div>
  )
}

function QuestionParameters({ onRemove }: { onRemove: () => void }) {
  const [answerType, setAnswerType] = useState<'boolean' | 'choice' | 'score'>('boolean')
  const [advancedOpen, setAdvancedOpen] = useState(true)

  return (
    <div className="space-y-5">
      <div className="flex gap-3 rounded-md border border-status-warning-text bg-status-warning-bg p-3 text-body-sm leading-relaxed text-font-primary">
        <i className="ph ph-warning text-body-lg text-status-warning-text" aria-hidden="true" />
        <p>Not connected from Event, so this step will not run. Connect it from the previous step using &quot;Continue to&quot;.</p>
      </div>
      <div className="flex gap-3 rounded-md border border-error bg-error-soft p-3 text-body-sm text-font-primary">
        <i className="ph ph-warning-circle text-body-lg text-error" aria-hidden="true" />
        <p>Question: enter the question text.</p>
      </div>

      <NumberedSection number="1" title="Question" info>
        <Textarea className="resize-y bg-canvas px-3 py-3" placeholder="Is this event related to a natural disaster?" />
      </NumberedSection>

      <NumberedSection number="2" title="Answer type">
        <div className="grid grid-cols-3 overflow-hidden rounded-md border border-border-soft bg-canvas">
          {([['boolean', 'Yes / no'], ['choice', 'Single choice'], ['score', 'Score']] as const).map(([value, label]) => (
            <button key={value} type="button" onClick={() => setAnswerType(value)} className={cn('relative h-10 text-body-sm font-semibold text-font-secondary hover:bg-item-active', answerType === value && 'bg-item-active text-font-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary')}>{label}</button>
          ))}
        </div>
      </NumberedSection>

      <NumberedSection number="3" title="Answer meaning" info>
        <div className="overflow-hidden rounded-md border border-border-control bg-canvas text-body-md">
          <div className="grid grid-cols-[88px_1fr] border-b border-border-soft"><span className="border-r border-border-soft px-4 py-3 font-mono text-font-secondary">Yes</span><input className="bg-transparent px-4 text-font-primary outline-none" placeholder="means…" /></div>
          <div className="grid grid-cols-[88px_1fr]"><span className="border-r border-border-soft px-4 py-3 font-mono text-font-secondary">No</span><input className="bg-transparent px-4 text-font-primary outline-none" placeholder="means…" /></div>
        </div>
      </NumberedSection>

      <NumberedSection number="4" title="Continue to" info>
        <div className="flex items-center gap-3 text-body-sm text-font-muted"><span>stop here</span><SelectControl className="h-10 w-56"><option>+ Connect…</option><option>Agent</option><option>Decision model</option></SelectControl></div>
      </NumberedSection>

      <section className="-mx-6 border-t border-border-soft px-6 pt-4">
        <button type="button" className="flex w-full items-center gap-2 py-1.5 text-left text-body-md font-semibold text-font-secondary hover:text-font-primary" onClick={() => setAdvancedOpen((current) => !current)}><i className={cn('ph ph-caret-right transition-transform', advancedOpen && 'rotate-90')} aria-hidden="true" /> Advanced settings</button>
        {advancedOpen && <div className="mt-4 grid grid-cols-2 gap-4">
          <Field label="Code" info><input className="h-14 w-full rounded-md border border-border-control bg-canvas px-5 font-mono text-body-lg text-font-primary" defaultValue="question" /></Field>
          <Field label="Prompt text" info><Textarea className="bg-canvas px-3 py-3 font-mono leading-relaxed" defaultValue={'{{ event.title }}\n\n{{ event.summary }}'} /><p className="text-body-sm text-font-muted">Other steps read this as <span className="font-mono">node: yes probability, 0–1.</span></p></Field>
          <Field label="Base URL" info><input className="h-14 w-full rounded-md border border-border-control bg-canvas px-5 text-body-lg text-font-primary" placeholder="Default" /></Field>
          <Field label="Model" info><input className="h-14 w-full rounded-md border border-border-control bg-canvas px-5 font-mono text-body-lg text-font-primary" defaultValue="clef-flash" /></Field>
          <Field label="Timeout (seconds)" info><input className="h-14 w-full rounded-md border border-border-control bg-canvas px-5 text-body-lg text-font-primary" type="number" defaultValue="15" /></Field>
        </div>}
        <Button type="button" variant="ghost" size="sm" className="mb-1 mt-5 px-0 text-error hover:bg-transparent hover:text-error" onClick={onRemove}><i className="ph ph-trash" aria-hidden="true" /> Remove from workflow</Button>
      </section>
    </div>
  )
}

function ConditionParameters() {
  const [elifCount, setElifCount] = useState(0)
  const [showElse, setShowElse] = useState(true)

  return (
    <div className="space-y-5">
      <div className="flex gap-3 rounded-md border border-status-warning-text bg-status-warning-bg p-3 leading-relaxed text-font-primary">
        <i className="ph ph-warning text-body-lg text-status-warning-text" aria-hidden="true" />
        <p>Not connected from Event, so this step will not run. Connect it from the previous step using &quot;Continue to&quot;.</p>
      </div>
      <div className="flex gap-3 rounded-md border border-error bg-error-soft p-3 text-font-primary">
        <i className="ph ph-warning-circle text-body-lg text-error" aria-hidden="true" />
        <p>Branching, branch 1: complete the rule.</p>
      </div>

      <NumberedSection number="1" title="Branches" info>
        <div className="mb-4 flex gap-3 rounded-md border border-status-warning-text bg-status-warning-bg p-3 leading-relaxed text-font-primary">
          <i className="ph ph-warning text-body-lg text-status-warning-text" aria-hidden="true" />
          <p>Connect another step first (for example, AI Question) so this branch has an answer to evaluate.</p>
        </div>
        <BranchRule label="IF" />
        {Array.from({ length: elifCount }, (_, index) => <BranchRule key={index} label={`ELIF ${index + 1}`} />)}
        {showElse && <ElseRule />}
        <div className="mt-4 flex items-center gap-4">
          <Button type="button" variant="outline" size="sm" onClick={() => setElifCount((count) => count + 1)}><i className="ph ph-plus" aria-hidden="true" /> Add elif</Button>
          <Button type="button" variant="ghost" size="sm" className="text-font-secondary" onClick={() => setShowElse(false)} disabled={!showElse}>Remove else</Button>
        </div>
      </NumberedSection>
    </div>
  )
}

function BranchRule({ label }: { label: string }) {
  return (
    <div className="mb-3 overflow-hidden rounded-md border border-border-control bg-canvas">
      <div className="flex items-center border-b border-border-soft px-4 py-3">
        <Badge variant="neutral" className="rounded-sm bg-accent-dark px-3 py-1.5 font-mono text-primary">{label}</Badge>
        <div className="ml-auto flex gap-3 text-font-muted"><i className="ph ph-arrow-up" aria-hidden="true" /><i className="ph ph-arrow-down" aria-hidden="true" /><i className="ph ph-x" aria-hidden="true" /></div>
      </div>
      <div className="space-y-2 p-4">
        <label className="block text-body-sm text-font-secondary">Step</label>
        <SelectControl><option>Select a previous step…</option><option>Question</option><option>Event</option><option>risk-response</option></SelectControl>
      </div>
      <div className="flex items-center gap-2 border-t border-border-soft px-4 py-3 text-body-sm text-font-muted">
        <i className="ph ph-arrow-elbow-down-right" aria-hidden="true" /> Continue to <span>stop here</span>
        <SelectControl className="ml-auto h-10 w-48"><option>+ Connect…</option><option>Agent</option><option>Decision model</option></SelectControl>
      </div>
    </div>
  )
}

function ElseRule() {
  return (
    <div className="overflow-hidden rounded-md border border-border-control bg-canvas">
      <div className="border-b border-border-soft px-4 py-3"><Badge variant="neutral" className="rounded-sm px-3 py-1.5 font-mono">ELSE</Badge></div>
      <p className="px-4 py-4 text-body-sm text-font-muted">Used when none of the branches above match.</p>
      <div className="flex items-center gap-2 border-t border-border-soft px-4 py-3 text-body-sm text-font-muted">
        <i className="ph ph-arrow-elbow-down-right" aria-hidden="true" /> Continue to <span>stop here</span>
        <SelectControl className="ml-auto h-10 w-48"><option>+ Connect…</option><option>Agent</option><option>Decision model</option></SelectControl>
      </div>
    </div>
  )
}

function SettingsPanel() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Field label="Retry on failure"><select className="h-12 w-full rounded-md border border-border-control bg-canvas px-4 text-font-primary"><option>Enabled · up to 3 retries</option><option>Disabled</option></select></Field>
      <Field label="Timeout"><input className="h-12 w-full rounded-md border border-border-control bg-canvas px-4 text-font-primary" defaultValue="120 seconds" /></Field>
      <Field label="Error handling"><select className="h-12 w-full rounded-md border border-border-control bg-canvas px-4 text-font-primary"><option>Stop workflow</option><option>Continue</option></select></Field>
      <div className="col-span-2"><Field label="Notes"><Textarea className="bg-canvas" placeholder="Add configuration notes…" /></Field></div>
    </div>
  )
}

function NumberedSection({ number, title, info, children }: { number: string; title: string; info?: boolean; children: ReactNode }) {
  return (
    <section>
      <div className="mb-3 flex items-center gap-3">
        <span className="flex size-7 items-center justify-center rounded-sm bg-accent-dark font-mono text-body-sm font-bold text-primary">{number}</span>
        <h3 className="font-mono text-label-md font-semibold uppercase tracking-[0.14em] text-font-secondary">{title}</h3>
        {info && <i className="ph ph-info text-body-md text-font-muted" aria-hidden="true" />}
      </div>
      {children}
    </section>
  )
}

function Field({ label, info, children }: { label: string; info?: boolean; children: ReactNode }) {
  return <label className="block space-y-1.5 text-body-sm font-medium text-font-secondary"><span className="flex items-center gap-1.5">{label}{info && <i className="ph ph-info text-body-md text-font-muted" aria-hidden="true" />}</span>{children}</label>
}

function SelectControl({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('relative block h-10 w-full', className)}>
      <select className="size-full min-h-10 appearance-none rounded-md border border-border-control bg-panel py-2 pl-4 pr-12 text-font-primary outline-none transition-colors hover:border-font-muted focus:border-primary">
        {children}
      </select>
      <i className="ph ph-caret-down pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-body-sm text-font-secondary" aria-hidden="true" />
    </span>
  )
}
