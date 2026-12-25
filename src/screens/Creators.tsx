import { useOS } from '../state/os'

export function Creators() {
  const { openApp } = useOS()
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">Different Minds · Shared Energy</div>
          <h2 className="font-headline text-[34px] leading-none m-0 mt-0.5">MEET THE CREATIVE MINDS.</h2>
        </div>
        <span className="text-[10.5px] bg-[#D5E637] rounded-full px-2.5 py-0.5 font-semibold">Open Network</span>
      </div>
      <p className="text-[12.5px] text-neutral-700 m-0">UNGEN assembles bespoke creative units per project across multidisciplinary craft:</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 font-mono text-[11px]">
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">01 / Filmmakers</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">02 / Photographers</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">03 / Directors</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">04 / Designers</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">05 / Writers</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">06 / Editors</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">07 / CGI Artists</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">08 / AI Artists</div>
        <div className="p-2.5 bg-white rounded-lg border border-black/10 shadow-sm">09 / Strategists</div>
      </div>
      <div className="p-3 bg-[#1C1C1E] text-white rounded-xl flex items-center justify-between gap-3 shadow-sm">
        <span className="text-[11.5px] text-neutral-300">Collaborate on upcoming studio briefs (no guaranteed volume).</span>
        <button type="button" onClick={() => openApp('briefs')} className="bg-[#D5E637] text-[#101010] px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer border-0 shrink-0">View Brief Board →</button>
      </div>
    </div>
  )
}
