import { useState, type FormEvent } from 'react'

type Brief = { ref: string; cat: string; tag: string; meta: string; title: string; text: string; detail?: { intro: string; facts: [string, string][] } }

const BRIEFS: Brief[] = [
  {
    ref: 'BB-014', cat: 'FILM', tag: 'bg-red text-ink', meta: 'MUMBAI / REMOTE · 3 WKS', title: '16mm Documentary Director & Colorist',
    text: 'Short observational portrait of nocturnal street printmakers. Seeking tactile handheld camera sense and warm grain grading.',
    detail: {
      intro: 'An observational 6-minute short film following nocturnal street printmakers in Mumbai. Built around natural sodium-vapor light, tactile sound, and unhurried pacing.',
      facts: [
        ['Deliverables', '1× 6-min Master Film + 3× 30s Vertical Cutdowns'],
        ['Timeline', '3 Weeks (Prep + 2 Shoot Nights + Grade)'],
        ['Crew Unit', 'Producer + Sound Recordist already attached'],
      ],
    },
  },
  { ref: 'BB-019', cat: 'DESIGN', tag: 'bg-lime text-ink', meta: 'REMOTE · 4 WKS', title: 'Editorial Print & Zine System Designer', text: 'Build a modular 32-page risograph zine grid and poster series for an independent architecture symposium.' },
  { ref: 'BB-022', cat: 'STRATEGY', tag: 'bg-blue text-paper', meta: 'HYBRID · 2 WKS', title: 'Cultural Researcher & Positioning Lead', text: 'Field interviews and narrative framing for a community-owned renewable energy cooperative launching in Q3.' },
  { ref: 'BB-025', cat: 'AUDIO', tag: 'bg-paper text-ink', meta: 'REMOTE · 2 WKS', title: 'Foley & Modular Synth Sound Designer', text: 'Craft analog tactile UI clicks, reel transitions, and an ambient 4-minute score for a studio anthology film.' },
]
const CATEGORIES = ['ALL', ...BRIEFS.map(b => b.cat)]

const Tag = ({ brief }: { brief: Brief }) => <span className={`${brief.tag} border border-black px-2 py-0.5 font-mono text-[9.5px] font-semibold`}>{brief.cat} · SAMPLE BRIEF</span>

export function BriefBoard() {
  const [category, setCategory] = useState('ALL')
  const [query, setQuery] = useState('')
  const [openRef, setOpenRef] = useState<string | null>(null)

  const open = BRIEFS.find(b => b.ref === openRef)
  if (open) return <BriefDetail brief={open} onBack={() => setOpenRef(null)} />

  const term = query.toLowerCase().trim()
  const briefs = BRIEFS.filter(b => (category === 'ALL' || b.cat === category) && Object.values(b).join(' ').toLowerCase().includes(term))
  return (
    <div className="p-4 md:p-7 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <div className="font-mono text-[10px] text-muted-paper mb-1">BRIEF BOARD / ILLUSTRATIVE SAMPLE CALLS</div>
          <h1 className="font-headline text-[38px] md:text-[48px] leading-none m-0">Make things with the right people.</h1>
        </div>
        <input type="text" aria-label="Search briefs" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search briefs (e.g. sound, print)..." className="bg-white border-[1.5px] border-black px-3 py-2 font-mono text-[11px] w-64 max-w-full" />
      </div>

      <div className="flex flex-wrap gap-2 border-y-[1.5px] border-black py-3">
        {CATEGORIES.map(cat => (
          <button key={cat} type="button" aria-pressed={cat === category} onClick={() => setCategory(cat)} className={`px-3.5 py-1.5 border border-black font-mono text-[11px] cursor-pointer ${cat === category ? 'bg-lime font-semibold' : 'bg-paper'}`}>
            {cat === 'ALL' ? `ALL (${BRIEFS.length})` : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {briefs.map(b => (
          <article key={b.ref} className="border-[1.5px] border-black bg-surface-card p-5 flex flex-col justify-between gap-4 shadow-[5px_5px_0_#000]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-1 mb-2">
                <Tag brief={b} />
                <span className="font-mono text-[10px] text-muted-paper">{b.meta}</span>
              </div>
              <h2 className="font-title text-[22px] font-semibold m-0 mb-1.5">{b.title}</h2>
              <p className="text-[12.5px] text-muted-paper m-0">{b.text}</p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-black/20">
              <span className="font-mono text-[10px]">REF: {b.ref}</span>
              <button type="button" onClick={() => setOpenRef(b.ref)} className="bg-ink text-lime border border-black px-3.5 py-1.5 font-mono text-[10.5px] font-semibold">Express Interest →</button>
            </div>
          </article>
        ))}
      </div>

      {briefs.length === 0 && (
        <div className="border-[1.5px] border-black bg-paper p-8 text-center space-y-3">
          <div className="font-mono text-[11px] bg-ink text-lime inline-block px-2.5 py-1">NO MATCHING BRIEFS FOUND</div>
          <p className="text-[13px] text-muted-paper m-0">Try clearing your search query or switching back to ALL categories.</p>
          <button type="button" onClick={() => { setCategory('ALL'); setQuery('') }} className="bg-blue text-paper border border-black px-4 py-2 font-mono text-[11px] cursor-pointer">Reset Filters</button>
        </div>
      )}
    </div>
  )
}

const FIELDS = [
  { name: 'name', label: 'Full Name *', type: 'text' },
  { name: 'email', label: 'Email *', type: 'email' },
  { name: 'url', label: 'Reel / Portfolio URL *', type: 'url' },
]
const INPUT = 'w-full bg-white border-[1.5px] border-black px-3 py-2 text-[12.5px]'

function BriefDetail({ brief, onBack }: { brief: Brief; onBack: () => void }) {
  const [status, setStatus] = useState<'idle' | 'error' | 'ok'>('idle')
  const facts: [string, string][] = brief.detail?.facts ?? [['Location & timeline', brief.meta]]
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    setStatus(FIELDS.every(f => String(data.get(f.name)).trim()) ? 'ok' : 'error')
  }
  return (
    <div className="p-4 md:p-7 space-y-5">
      <button type="button" onClick={onBack} className="bg-paper border border-black/30 px-2 py-0.5 font-mono text-[10px]">← Brief Board</button>
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.05fr] gap-7">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Tag brief={brief} />
            <span className="font-mono text-[10px] text-muted-paper">REF: {brief.ref}</span>
          </div>
          <h1 className="font-headline text-[42px] leading-none m-0">{brief.title}</h1>
          <p className="text-[13px] text-muted-paper m-0">{brief.detail?.intro ?? brief.text}</p>
          <div className="border-[1.5px] border-black bg-surface-card p-4 space-y-2.5 text-[12.5px]">
            {facts.map(([label, value]) => <div key={label}><strong className="font-mono text-[10px] uppercase block text-muted-paper">{label}</strong>{value}</div>)}
          </div>
          <div className="border border-black bg-paper p-3.5 font-mono text-[10px] text-muted-paper">Note: This brief is an illustrative sample demonstrating how UNGEN Studios structures independent crew calls.</div>
        </div>
        <form noValidate onSubmit={submit} className="border-[1.5px] border-black bg-surface-card p-6 space-y-4 shadow-[6px_6px_0_#000]">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-[22px] font-semibold m-0">Creator Interest Form</h2>
            <span className="font-mono text-[9.5px] bg-ink text-lime px-2 py-0.5 shrink-0">UI PROTOTYPE</span>
          </div>
          <div className="space-y-3">
            {FIELDS.map(f => (
              <label key={f.name} className="block font-mono text-[10px] uppercase"><span className="block mb-1">{f.label}</span><input name={f.name} type={f.type} className={`font-body normal-case ${INPUT}`} /></label>
            ))}
            <label className="block font-mono text-[10px] uppercase"><span className="block mb-1">Why this brief fits your eye</span><textarea name="note" rows={2} className={`font-body normal-case ${INPUT}`} /></label>
          </div>
          <button type="submit" className="w-full bg-blue text-paper border-2 border-black py-2.5 font-mono text-[11px] font-semibold cursor-pointer">Submit Interest →</button>
          <div role="status">
            {status === 'error' && <div className="border-[1.5px] border-black bg-red text-ink p-2.5 font-mono text-[10.5px]">⚠ Please complete Name, Email, and Portfolio URL before submitting.</div>}
            {status === 'ok' && <div className="border-[1.5px] border-black bg-lime text-ink p-3 font-mono text-[10.5px] font-semibold">✓ Prototype only — your interest was not sent anywhere.</div>}
          </div>
        </form>
      </div>
    </div>
  )
}
