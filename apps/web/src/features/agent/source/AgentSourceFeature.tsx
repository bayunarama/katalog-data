import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PerfectScrollArea } from '@/components/wrappers/PerfectScrollArea'
import { EventBrowserDialog } from '@/features/agent/components/EventBrowserDialog'
import { AgentSettingsDialog } from '@/features/agent/components/AgentSettingsDialog'
import { FrameworkWorkspacePanel } from '@/features/agent/components/FrameworkWorkspacePanel'
import { RunAnalysisDialog } from '@/features/agent/components/RunAnalysisDialog'
import { HorizontalBuildStepper } from '@/features/agent/workflow/components/HorizontalBuildStepper'
import { cn } from '@/utils/cn'

const CATEGORIES = [
  ['IDE', 'Ideology', 3], ['POL', 'Politics', 8], ['ECO', 'Economy', 9], ['SOC', 'Social', 8], ['CUL', 'Culture', 3],
  ['DEF', 'Defense', 4], ['SEC', 'Security', 12], ['DIS', 'Disaster', 2], ['TEC', 'Technology', 4], ['HLT', 'Health', 10],
] as const

export function AgentSourceFeature() {
  const navigate = useNavigate()
  const [sourceTab, setSourceTab] = useState<'categories' | 'framework'>('categories')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Record<string, boolean>>({ DEF: true, HLT: true })
  const categories = useMemo(() => CATEGORIES.filter(([code, name]) => `${code} ${name}`.toLowerCase().includes(query.toLowerCase())), [query])

  return <div className="h-full min-h-0 w-full overflow-hidden bg-app text-font-primary"><PerfectScrollArea className="h-full" options={{ wheelPropagation: false }}><div className="flex min-h-full flex-col">
    <header className="flex min-h-14 items-center justify-between border-b border-border-soft px-6"><div className="flex items-center gap-2 text-body-sm"><span className="text-font-muted">Configuration</span><span className="text-font-disabled">/</span><span>POV &amp; agent</span><span className="text-font-disabled">/</span><span className="text-primary">Source</span></div><div className="flex items-center gap-3"><Badge variant="success"><i className="ph-fill ph-circle mr-1 text-label-sm" /> engine active</Badge><span className="flex size-8 items-center justify-center rounded-full bg-accent-dark text-primary">A</span><div className="leading-tight"><p className="text-body-sm">Administrator</p><p className="text-label-sm text-font-muted">Default</p></div><Badge variant="outline" className="text-primary">superadmin</Badge></div></header>
    <main className="flex flex-1 flex-col px-6 py-5">
      <div className="mb-5 min-h-20"><p className="mb-3 text-body-sm text-font-muted">← POV &amp; agent</p><div className="flex items-center gap-3"><h1 className="text-h3 font-semibold">President of Indonesia</h1><Badge variant="outline">draft</Badge></div></div>
      <nav className="flex min-h-12 flex-wrap items-center justify-between gap-3" aria-label="Source navigation"><div className="flex items-center gap-1"><button type="button" onClick={() => setSourceTab('categories')} className={cn('relative flex h-12 items-center gap-2 px-4 text-body-md font-semibold transition-colors', sourceTab === 'categories' ? 'text-primary after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-font-secondary hover:text-font-primary')}><i className="ph ph-tag" aria-hidden="true" />Event categories</button><button type="button" onClick={() => setSourceTab('framework')} className={cn('relative flex h-12 items-center gap-2 px-4 text-body-md font-semibold transition-colors', sourceTab === 'framework' ? 'text-primary after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:bg-primary' : 'text-font-secondary hover:text-font-primary')}><i className="ph ph-tree-structure" aria-hidden="true" />Analysis framework</button></div><div className="ml-auto flex flex-wrap items-center justify-end gap-2"><AgentSettingsDialog /><EventBrowserDialog /><RunAnalysisDialog /><Button onClick={() => navigate('/agent')}>Test &amp; release</Button></div></nav>
      {sourceTab === 'framework' ? <FrameworkWorkspacePanel activeStep="source" /> : <>
      <div className="mt-4 grid min-h-16 grid-cols-[1fr_auto_1fr] items-center rounded-t-md border border-border-soft bg-toolbar px-5"><p className="justify-self-start text-body-lg font-semibold text-font-primary">Category catalog</p><HorizontalBuildStepper activeStep="source" compact className="min-w-0 justify-self-center" /><span aria-hidden="true" /></div>
      <section className="grid min-h-[560px] overflow-hidden rounded-b-md border border-t-0 border-border-soft bg-canvas xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 border-r border-border-soft"><div className="border-b border-border-soft p-4"><label className="flex h-10 items-center gap-2 rounded-md border border-border-control bg-canvas px-3"><i className="ph ph-magnifying-glass text-font-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent text-body-sm outline-none" placeholder="Search categories or questions…" /></label></div><div>{categories.map(([code, name, total]) => <button key={code} onClick={() => setSelected((current) => ({ ...current, [code]: !current[code] }))} className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-item-active"><i className={cn('ph ph-caret-right text-font-muted', selected[code] && 'rotate-90 text-primary')} /><span className={cn('w-10 font-mono text-label-sm font-semibold', selected[code] ? 'text-primary' : 'text-font-muted')}>{code}</span><span className="font-medium">{name}</span><span className={cn('ml-auto font-mono text-label-sm', selected[code] ? 'text-primary' : 'text-font-muted')}>{selected[code] ? 1 : 0}/{total}</span></button>)}</div></div>
          <aside className="flex min-h-0 flex-col"><div className="flex items-center justify-between border-b border-border-soft px-5 py-4"><p className="font-mono text-label-md font-semibold uppercase tracking-wider text-font-muted">AI assistant</p><i className="ph ph-sparkle text-primary" /></div><p className="border-b border-border-soft px-5 py-4 text-body-sm text-font-muted"><i className="ph ph-lightning mr-2" />Quick suggestions are unavailable: the embedding service is unavailable right now.</p><div className="p-5"><Button variant="outline" className="h-auto w-full items-start justify-start gap-3 whitespace-normal border-primary px-4 py-3 text-primary"><i className="ph ph-sparkle mt-0.5 shrink-0 text-body-lg" /><span className="min-w-0 flex-1 text-left"><span className="block text-body-md font-semibold leading-tight">Fill with AI</span><span className="mt-1 block text-label-sm font-normal leading-relaxed text-font-secondary">Reads the POV description, workspace, and taxonomy</span></span></Button><p className="mt-3 text-body-sm text-font-muted">Suggestions appear here with their reasoning; accepted suggestions are checked in the catalog.</p></div><div className="mt-auto flex justify-end border-t border-border-soft p-4"><Button variant="outline" size="sm">Continue to framework <i className="ph ph-arrow-right" /></Button></div></aside>
      </section><div className="mx-auto mt-5 w-fit rounded-full border border-border-soft bg-panel px-4 py-2 text-label-sm text-font-muted"><i className="ph ph-check-circle mr-2 text-primary" />No changes</div></>}
    </main>
  </div></PerfectScrollArea></div>
}
