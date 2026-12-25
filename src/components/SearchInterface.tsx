import { useState, type FormEvent } from 'react'
import { APPS, DOCK, getApp, type AppId } from '../config/apps'
import { FOLDERS } from '../config/folders'
import { INTELLIGENCE } from '../config/intelligence'
import { useOS } from '../state/os'
import { Modal } from './Modal'

type Result = { label: string; app: AppId; focus?: string }

const DEFAULT_RESULTS: Result[] = [...DOCK.main, ...DOCK.utilities].map(app => ({ label: getApp(app).name, app }))
const ALL_RESULTS: Result[] = [
  ...(Object.keys(APPS) as AppId[]).map(app => ({ label: getApp(app).name, app })),
  ...FOLDERS.map(f => ({ label: `${f.name} Folder`, app: f.app, focus: f.focus })),
  ...INTELLIGENCE.map(m => ({ label: m.title, app: 'intelligence' as const, focus: m.code })),
]

export function SearchInterface({ onClose }: { onClose: () => void }) {
  const { openApp } = useOS()
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const results = term ? ALL_RESULTS.filter(r => r.label.toLowerCase().includes(term)) : DEFAULT_RESULTS

  const open = (result: Result) => {
    onClose()
    openApp(result.app, result.focus)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (term && results[0]) open(results[0])
  }

  return (
    <Modal label="Spotlight Search" className="items-start pt-24" onClose={onClose}>
      <form onSubmit={submit} className="w-[540px] max-w-[92vw] bg-[#F5F5F7]/95 backdrop-blur-2xl border border-white/50 rounded-2xl p-3.5 space-y-3 shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-black/10 pb-2.5">
          <svg className="w-5 h-5 text-neutral-500 shrink-0" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8" /><path d="M13 13L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <input autoFocus type="text" aria-label="Search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Spotlight Search — Apps, Folders, Intelligence..." className="w-full bg-transparent border-0 text-[15px] text-[#1C1C1E] focus:outline-none" />
          <button type="button" onClick={onClose} className="text-[10.5px] text-neutral-500 bg-black/5 hover:bg-black/10 border-0 rounded px-2 py-0.5 cursor-pointer">ESC</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5 text-[12px]">
          {results.map(r => (
            <button key={r.label} type="button" onClick={() => open(r)} className="text-left px-2.5 py-1.5 bg-white/80 hover:bg-[#0A84FF] hover:text-white rounded-lg border border-black/5 cursor-pointer text-[#1C1C1E] font-medium transition-colors">{r.label}</button>
          ))}
        </div>
        {results.length === 0 && <p role="status" className="m-0 px-1 text-[12px] text-neutral-500">No results for “{query.trim()}”.</p>}
      </form>
    </Modal>
  )
}
