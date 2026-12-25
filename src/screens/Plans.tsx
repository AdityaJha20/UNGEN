import { useOS } from '../state/os'

export function Plans() {
  const { openApp } = useOS()
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div><div className="text-[11px] text-neutral-500 font-medium">Commercial Engagements</div><h2 className="font-headline text-[32px] leading-none m-0 mt-0.5">ENGAGEMENT TIERS.</h2></div>
        <span className="text-[10px] bg-[#1C1C1E] text-[#D5E637] rounded-full px-2.5 py-0.5 font-medium">Pricing on Approval</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        <div className="p-3.5 bg-white rounded-xl border border-black/10 shadow-sm"><div className="font-mono text-[10.5px] font-bold">ESSENTIAL</div><p className="text-[11.5px] text-neutral-600 m-0 mt-1">Foundational brand clarity &amp; core creative cadence.</p><button type="button" onClick={() => openApp('contact')} className="mt-3 w-full bg-[#1C1C1E] text-[#D5E637] py-1.5 rounded-lg text-[11px] font-medium border-0 cursor-pointer">Discuss Scope</button></div>
        <div className="p-3.5 bg-[#D5E637] rounded-xl border border-black/15 shadow-sm"><div className="font-mono text-[10.5px] font-bold">GROWTH</div><p className="text-[11.5px] text-[#101010] m-0 mt-1">Multi-channel campaigns, production crews &amp; media.</p><button type="button" onClick={() => openApp('contact')} className="mt-3 w-full bg-[#1C1C1E] text-white py-1.5 rounded-lg text-[11px] font-medium border-0 cursor-pointer">Discuss Scope</button></div>
        <div className="p-3.5 bg-white rounded-xl border border-black/10 shadow-sm"><div className="font-mono text-[10.5px] font-bold">SCALE</div><p className="text-[11.5px] text-neutral-600 m-0 mt-1">Full ecosystem partnership &amp; dedicated creative units.</p><button type="button" onClick={() => openApp('contact')} className="mt-3 w-full bg-[#0655FF] text-white py-1.5 rounded-lg text-[11px] font-medium border-0 cursor-pointer">Discuss Scope</button></div>
      </div>
    </div>
  )
}
