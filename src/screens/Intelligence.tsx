import { useState } from 'react'
import { INTELLIGENCE } from '../config/intelligence'

const INTRO = { ...INTELLIGENCE[0], text: 'See beyond the obvious — cultural signals, human observation, and audience truth before a single brief is written.' }

export function Intelligence({ focus }: { focus?: string }) {
  const [code, setCode] = useState(focus)
  const [lastFocus, setLastFocus] = useState(focus)
  if (focus !== lastFocus) {
    setLastFocus(focus)
    setCode(focus)
  }
  const current = INTELLIGENCE.find(m => m.code === code) ?? INTRO
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">Connected Intelligence Architecture</div>
          <h2 className="font-headline text-[32px] leading-none m-0 mt-0.5">INTELLIGENCE IN MOTION.</h2>
        </div>
        <span className="text-[10.5px] bg-[#FF432E] text-white rounded-full px-2.5 py-0.5 font-semibold">In Development</span>
      </div>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-1.5 font-mono text-[10px]">
        {INTELLIGENCE.map(m => (
          <button key={m.code} type="button" aria-pressed={m.code === current.code} onClick={() => setCode(m.code)} className={`p-2 rounded-lg border border-black/10 text-center cursor-pointer transition-colors ${m.code === current.code ? 'bg-[#1C1C1E] text-[#D5E637] shadow-sm' : 'bg-white text-[#101010] hover:bg-[#0A84FF]/10'}`}>
            <div className="font-bold text-[12px]">{m.code}</div>
            <div className="text-[9px] truncate">{m.short}</div>
          </button>
        ))}
      </div>
      <div className="p-4 bg-[#1C1C1E] text-[#F4F2ED] rounded-xl border border-black/15 space-y-1.5 shadow-md" aria-live="polite">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#D5E637] font-semibold">{current.title}</span>
          <span className="text-[9.5px] bg-[#FF432E] text-white rounded-full px-2 py-0.5 font-semibold">IN DEVELOPMENT</span>
        </div>
        <p className="text-[12.5px] text-neutral-300 m-0">{current.text}</p>
      </div>
    </div>
  )
}
