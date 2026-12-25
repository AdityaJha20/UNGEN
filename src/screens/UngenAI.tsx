import { useState } from 'react'

const COLORS = ['text-[#0655FF]', 'text-[#FF432E]', 'text-[#101010]']

// Strategy copy is from the OS window; Campaign and Story come from the Stitch UNGEN.AI workspace screen.
const MODES = {
  Strategy: [
    ['Q1 / CORE TENSION', 'What weekly ritual makes listeners return without an algorithm?'],
    ['Q2 / TRUTH', 'What part of the scene feels flattened right now?'],
    ['Q3 / ARTIFACT', 'What single 12-min dispatch proves this voice in one night?'],
  ],
  Campaign: [
    ['Q1 / CULTURAL ENTRY POINT', 'Where does this conversation already happen offline before a brand ever shows up?'],
    ['Q2 / PARTICIPATORY HOOK', 'What can people remix, print, or pass along without asking your permission?'],
    ['Q3 / MOMENTUM CADENCE', 'How does week three feel sharper and more specific than launch day?'],
  ],
  Story: [
    ['Q1 / HUMAN ANCHOR', 'Whose voice carries the real stakes of this story—and what are they risking?'],
    ['Q2 / SENSORY TEXTURE', 'What ambient sound, object, or room tells the story without a single line of voiceover?'],
    ['Q3 / UNRESOLVED QUESTION', 'What honest question should stay open after the final frame cuts to black?'],
  ],
}
type Mode = keyof typeof MODES

export function UngenAI() {
  const [mode, setMode] = useState<Mode>('Strategy')
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">Local UI Prototype · Human-Led Inquiry</div>
          <h2 className="font-headline text-[32px] leading-none m-0 mt-0.5">SHARPEN THE QUESTION.</h2>
        </div>
        <span className="text-[10.5px] bg-[#D5E637] rounded-full px-2.5 py-0.5 font-semibold">Prototype</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[11px] font-medium bg-black/5 p-1 rounded-xl">
        {(Object.keys(MODES) as Mode[]).map(m => (
          <button key={m} type="button" aria-pressed={m === mode} onClick={() => setMode(m)} className={`p-1.5 text-center ${m === mode ? 'bg-white rounded-lg shadow-sm font-semibold text-[#101010]' : 'text-neutral-600'}`}>{m}</button>
        ))}
      </div>
      <textarea rows={2} aria-label="Your idea" defaultValue="Launch an independent audio-visual journal for emerging South Asian electronic musicians." className="w-full max-md:min-h-[124px] bg-white rounded-xl border border-black/15 p-3 text-[12.5px] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#0A84FF]" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11.5px]" aria-live="polite">
        {MODES[mode].map(([tag, question], i) => (
          <div key={tag} className="p-3 bg-white rounded-xl border border-black/10 shadow-sm"><strong className={`font-mono text-[9.5px] ${COLORS[i]} block mb-1`}>{tag}</strong>{question}</div>
        ))}
      </div>
    </div>
  )
}
