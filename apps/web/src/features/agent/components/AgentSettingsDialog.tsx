import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { cn } from '@/utils/cn'

export function AgentSettingsDialog() {
  const [active, setActive] = useState(true)
  const [provider, setProvider] = useState<'gateway' | 'endpoint'>('gateway')

  return (
    <Dialog>
      <DialogTrigger asChild><Button type="button" variant="outline" size="icon" aria-label="Settings" title="Settings"><i className="ph ph-gear" aria-hidden="true" /></Button></DialogTrigger>
      <DialogContent className="w-[calc(100vw-3rem)] max-w-5xl overflow-hidden rounded-md p-0">
        <DialogTitle className="border-b border-border-soft px-5 py-4 text-h4">POV settings</DialogTitle>
        <div className="grid gap-4 bg-app p-5 xl:grid-cols-2">
          <section className="self-start overflow-hidden rounded-md border border-border-soft bg-panel">
            <header className="border-b border-border-soft px-5 py-4"><h2 className="text-body-lg font-semibold text-font-primary">General</h2></header>
            <div className="space-y-4 p-5">
              <Field label="Name" required><Input defaultValue="President of Indonesia" /></Field>
              <Field label="Description"><textarea defaultValue="Monitor sovereignty issues, national political and economic stability, and geopolitical dynamics that threaten national resilience and public trust." className="min-h-24 w-full resize-y rounded-md border border-border-control bg-canvas px-3 py-2 text-body-sm text-font-primary outline-none focus:border-primary" /></Field>
              <button type="button" aria-pressed={active} onClick={() => setActive((value) => !value)} className="flex items-center gap-3 text-body-sm text-font-primary"><span className={cn('relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors', active ? 'bg-primary' : 'bg-border-control')}><span className={cn('absolute left-1 top-1 size-4 rounded-full bg-canvas transition-transform', active && 'translate-x-5')} /></span>Active (receives events and automatic runs)</button>
              <Button type="button">Save</Button>
            </div>
          </section>

          <section className="overflow-hidden rounded-md border border-border-soft bg-panel">
            <header className="border-b border-border-soft px-5 py-4"><h2 className="text-body-lg font-semibold text-font-primary">LLM</h2><p className="mt-1 text-body-sm text-font-muted">Used by all agents in this POV unless an agent has its own override.</p></header>
            <div className="space-y-4 p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <ProviderButton active={provider === 'gateway'} icon="ph-cloud" title="Model gateway" description="Shared LiteLLM; just select a model." onClick={() => setProvider('gateway')} />
                <ProviderButton active={provider === 'endpoint'} icon="ph-hard-drives" title="Custom endpoint" description="Base URL and API key owned by this POV." onClick={() => setProvider('endpoint')} />
              </div>
              {provider === 'gateway' ? <><Field label="Model" required><button type="button" className="flex h-10 w-full items-center justify-between rounded-md border border-border-control bg-canvas px-3 font-mono text-body-sm text-font-primary"><span>deepseek/deepseek-v4-flash</span><i className="ph ph-caret-down text-font-muted" /></button><p className="mt-2 text-label-sm text-font-muted">19 models available in the gateway.</p></Field></> : <><Field label="Base URL" required><Input placeholder="https://api.example.com/v1" /></Field><Field label="API key" required><Input type="password" placeholder="••••••••••••••••" /></Field></>}
              <Field label="Max tokens"><Input defaultValue="32000" className="font-mono" /></Field>
              <div className="flex flex-wrap gap-2"><Button type="button">Save LLM</Button><Button type="button" variant="outline">Test connection</Button></div>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Field({ label, required = false, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return <label className="block"><span className="mb-2 block text-body-sm font-medium text-font-primary">{label}{required && <span className="ml-1 text-error">*</span>}</span>{children}</label>
}

function ProviderButton({ active, icon, title, description, onClick }: { active: boolean; icon: string; title: string; description: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className={cn('flex min-h-24 items-start gap-3 rounded-md border p-4 text-left transition-colors', active ? 'border-primary bg-accent-dark' : 'border-border-soft bg-canvas hover:border-border-control')}><i className={cn('ph mt-1 text-body-lg', icon, active ? 'text-primary' : 'text-font-muted')} /><span><strong className="block text-body-md text-font-primary">{title}</strong><span className="mt-1 block text-body-sm text-font-muted">{description}</span></span></button>
}
