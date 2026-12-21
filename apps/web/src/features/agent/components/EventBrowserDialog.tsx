import { useMemo, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { PerfectScrollArea } from '@/components/wrappers/PerfectScrollArea'

const EVENTS = [
  { title: 'Pakistan Urges Afghanistan to Act Against Militant Groups', summary: 'Pakistan urges Afghanistan to take concrete action against militant groups using border areas.', location: '', category: ['POL-07', 'CAT-DEF', 'POL-04'], subcategory: ['DEF-03', 'POL-04-04'], pov: ['president_ri', 'test', '+3'], activity: '15.10', status: 'newly created' },
  { title: 'Benjamin Netanyahu Threatens Preemptive Strike Before Election', summary: 'Israel warns Iran and its allies not to disrupt the upcoming parliamentary election.', location: 'Tehran', category: ['POL-07', 'CAT-DEF', 'POL-02'], subcategory: ['POL-07-03', 'POL-07-04'], pov: ['president_ri', 'astamaops_mabes_polri', '+1'], activity: '15.03', status: 'started Oct 15, 21:13' },
  { title: 'Israeli Voter Suppression and Military Activity at Saudi Border', summary: 'Regional reporting highlights voter suppression and increased military activity near the border.', location: 'Daraa', category: ['POL-02', 'POL-07', 'CAT-DEF'], subcategory: ['POL-02-03', 'DEF-04'], pov: ['president_ri', 'pussiberad', '+2'], activity: '15.00', status: 'newly created' },
  { title: 'Residents Poisoned After Community Meal in Langkat', summary: 'Dozens of residents reportedly suffered food poisoning after attending a community gathering.', location: 'North Sumatra', category: ['CAT-HLT', 'HLT-05'], subcategory: ['HLT-02', 'HLT-05-01'], pov: ['president_ri'], activity: '15.00', status: 'newly created' },
  { title: 'Maritime Officer Dies After Patrol Boat Incident', summary: 'A maritime officer died after a patrol boat became trapped against a concrete structure.', location: '', category: ['SEC-02', 'CAT-TRN', 'CAT-DEF'], subcategory: ['TRN-05', 'SEC-02-02'], pov: ['president_ri', 'astamaops_mabes_polri', '+1'], activity: '14.50', status: 'newly created' },
  { title: '417 Students Report Food Poisoning After School Meal', summary: 'Students were treated after allegedly consuming contaminated meals distributed at school.', location: 'West Java', category: ['CAT-HLT', 'HLT-05', 'SOC-08'], subcategory: ['HLT-05-01', 'HLT-02'], pov: ['president_ri', 'bin_d7'], activity: '14.47', status: 'started 13:11' },
  { title: 'Wildfire Haze in Palangka Raya Reaches Dangerous Levels', summary: 'Thick haze and oxygen scarcity are affecting residents across Palangka Raya.', location: 'Central Kalimantan', category: ['CAT-ENV', 'ENV-09', 'CAT-DIS'], subcategory: ['ENV-09-02', 'DIS-01'], pov: ['president_ri', 'pussiberad', '+4'], activity: '14.43', status: 'started Oct 14, 18:31' },
]

export function EventBrowserDialog() {
  const [query, setQuery] = useState('')
  const visibleEvents = useMemo(() => EVENTS.filter((event) => `${event.title} ${event.summary}`.toLowerCase().includes(query.toLowerCase())), [query])

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline"><i className="ph ph-calendar-dots" aria-hidden="true" /> Event</Button>
      </DialogTrigger>
      <DialogContent className="flex h-[82vh] w-[calc(100vw-4rem)] max-w-none flex-col overflow-hidden rounded-md p-0">
        <DialogTitle className="border-b border-border-soft px-5 py-4 text-body-lg">Events</DialogTitle>
        <div className="grid gap-3 border-b border-border-soft p-5 xl:grid-cols-[minmax(260px,1.6fr)_auto_auto_repeat(3,minmax(150px,1fr))]">
          <label className="flex h-10 items-center gap-2 border border-border-control bg-canvas px-3"><i className="ph ph-magnifying-glass text-font-muted" /><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or summary..." className="h-auto border-0 bg-transparent p-0" /></label>
          <div className="flex h-10 border border-border-control"><FilterChoice active label="All" /><FilterChoice label="Large" /><FilterChoice label="Small" /></div>
          <div className="flex h-10 border border-border-control"><FilterChoice active label="All" /><FilterChoice label="Negative" /><FilterChoice label="Neutral" /><FilterChoice label="Positive" /></div>
          <FilterSelect label="All domains" />
          <FilterSelect label="All categories" />
          <FilterSelect label="President of Indonesia" active />
          <div className="flex items-center gap-2"><Input type="date" className="h-10" /><span className="text-font-muted">–</span><Input type="date" className="h-10" /></div>
        </div>
        <div className="flex items-center justify-between border-b border-border-soft px-5 py-3">
          <div className="flex items-center gap-3"><span className="border border-primary bg-accent-dark px-3 py-1.5 text-label-sm text-primary">POV: <strong>President of Indonesia</strong> ×</span><button type="button" className="text-body-sm text-font-muted hover:text-font-primary"><i className="ph ph-arrow-counter-clockwise mr-2" />Reset all</button></div>
          <span className="font-mono text-body-sm text-font-muted">17,710 events</span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">
          <PerfectScrollArea className="h-full">
            <div className="min-w-[1180px] px-5 pb-5">
              <div className="grid grid-cols-[minmax(460px,2.4fr)_1fr_1fr_1fr_130px] border-b border-border-soft bg-toolbar px-4 py-3 font-mono text-label-sm uppercase tracking-wider text-font-muted"><span>Event</span><span>Category</span><span>Subcategory</span><span>POV</span><span className="text-right">Activity</span></div>
              {visibleEvents.map((event, index) => <EventRow key={event.title} event={event} selected={index === 1 || index > 4} />)}
            </div>
          </PerfectScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function FilterChoice({ label, active = false }: { label: string; active?: boolean }) {
  return <button type="button" className={`px-3 text-body-sm ${active ? 'border-b-2 border-primary bg-item-active text-font-primary' : 'text-font-muted hover:text-font-primary'}`}>{label}</button>
}

function FilterSelect({ label, active = false }: { label: string; active?: boolean }) {
  return <button type="button" className={`flex h-10 items-center justify-between border px-3 text-left text-body-sm ${active ? 'border-primary text-font-primary' : 'border-border-control text-font-secondary'}`}><span className="truncate">{label}</span><i className="ph ph-caret-down text-font-muted" /></button>
}

function EventRow({ event, selected }: { event: (typeof EVENTS)[number]; selected: boolean }) {
  return <div className="grid grid-cols-[minmax(460px,2.4fr)_1fr_1fr_1fr_130px] border-b border-border-soft px-4 py-4 text-body-sm"><div className="pr-5"><p className="font-semibold text-font-primary"><span className={`mr-3 inline-block size-2 ${selected ? 'bg-primary' : 'border border-border-control'}`} />{event.title}</p><p className="mt-1 truncate text-font-muted">{event.summary}</p>{event.location && <p className="mt-1 text-label-sm uppercase text-font-disabled"><i className="ph ph-map-pin mr-1" />{event.location}</p>}</div><TagList tags={event.category} accent /><TagList tags={event.subcategory} /><TagList tags={event.pov} /><div className="text-right"><p className="font-mono text-body-md text-font-primary">{event.activity}</p><p className="mt-1 text-label-sm text-font-muted">{event.status}</p></div></div>
}

function TagList({ tags, accent = false }: { tags: readonly string[]; accent?: boolean }) {
  return <div className="flex flex-wrap content-start gap-1 pr-3">{tags.map((tag, index) => <span key={tag} className={index === 0 && accent ? 'border border-primary bg-accent-dark px-2 py-1 text-label-sm text-primary' : 'border border-border-control px-2 py-1 text-label-sm text-font-secondary'}>{tag}</span>)}</div>
}
