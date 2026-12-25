import { useOS } from '../state/os'

export function Briefs() {
  const { openApp } = useOS()
  return (
    <div className="space-y-3.5">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div><div className="text-[11px] text-neutral-500 font-medium">Illustrative Sample Calls</div><h2 className="font-headline text-[30px] leading-none m-0 mt-0.5">BRIEF BOARD.</h2></div>
        <button type="button" onClick={() => openApp('brief-board')} className="bg-[#1C1C1E] text-[#D5E637] px-3 py-1.5 rounded-lg text-[11px] font-medium">Full Board ↗</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 bg-white rounded-xl border border-black/10 shadow-sm"><span className="font-mono text-[9.5px] bg-[#FF432E] text-white px-2 py-0.5 rounded-full font-semibold">FILM · SAMPLE BRIEF</span><h3 className="font-title text-[15px] font-bold m-0 mt-2">16mm Documentary Director</h3><p className="text-[11.5px] text-neutral-600 m-0 mt-1">Observational 6-min portrait of nocturnal printmakers.</p></div>
        <div className="p-3.5 bg-white rounded-xl border border-black/10 shadow-sm"><span className="font-mono text-[9.5px] bg-[#D5E637] text-[#101010] px-2 py-0.5 rounded-full font-semibold">DESIGN · SAMPLE BRIEF</span><h3 className="font-title text-[15px] font-bold m-0 mt-2">Editorial Zine System</h3><p className="text-[11.5px] text-neutral-600 m-0 mt-1">32-page risograph zine for independent music collective.</p></div>
      </div>
    </div>
  )
}
