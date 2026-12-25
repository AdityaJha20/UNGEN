import { useOS } from '../state/os'

const SERVICES = [
  { id: 'strategy', kicker: '01 / STRATEGY & RESEARCH', title: 'Brand & Marketing Strategy', text: 'Cultural research, positioning, verbal identity, and go-to-market architecture.', row: 'bg-[#D5E637] text-[#101010]', button: 'bg-[#101010] text-[#D5E637] font-medium' },
  { id: 'production', kicker: '02 / MAKE IT REAL', title: 'Creative Production', text: 'Bespoke crews of independent directors, photographers, editors, and sound artists.', row: 'bg-[#FF432E] text-[#101010]', button: 'bg-white text-[#101010] font-medium shadow-sm' },
  { id: 'campaigns', kicker: '03 / MOVE CULTURE', title: 'Media & Continuous Campaigns', text: 'Campaign systems, creator-led series, and cultural distribution.', row: 'bg-[#0655FF] text-white', button: 'bg-[#D5E637] text-[#101010] font-semibold' },
]

export function Services({ focus }: { focus?: string }) {
  const { openApp } = useOS()
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">For Brands · One Ecosystem</div>
          <h2 className="font-headline text-[34px] leading-none m-0 mt-0.5">DISCOVER THE OPPORTUNITY.</h2>
        </div>
        <span className="text-[10.5px] bg-[#D5E637] rounded-full px-2.5 py-0.5 font-semibold">4 Service Areas</span>
      </div>
      <div className="rounded-xl border border-black/10 overflow-hidden divide-y divide-black/10 shadow-sm">
        {SERVICES.map(s => (
          <div key={s.id} className={`p-3.5 flex items-center justify-between gap-3 ${s.row} ${focus === s.id ? 'ring-2 ring-black' : ''}`}>
            <div><div className="font-mono text-[10px] font-semibold">{s.kicker}</div><h3 className="font-title text-[17px] font-bold m-0">{s.title}</h3><p className="text-[12px] m-0">{s.text}</p></div>
            <button type="button" onClick={() => openApp('contact')} className={`px-3.5 py-1.5 rounded-lg text-[11px] cursor-pointer border-0 shrink-0 ${s.button}`}>Brief Us →</button>
          </div>
        ))}
      </div>
    </div>
  )
}
