import { useOS } from '../state/os'
import communityCollage from '../assets/images/community_collage.webp'

export function Community() {
  const { openApp } = useOS()
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-4 items-center">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">Creativity Connects Us</div>
          <h2 className="font-headline text-[34px] leading-none m-0 mt-0.5">PEOPLE BEFORE PLATFORMS.</h2>
          <p className="text-[12.5px] text-neutral-600 mt-2 mb-0">An open ecosystem connecting independent makers through shared critiques, live sessions, and collaborative briefs.</p>
        </div>
        <img src={communityCollage} alt="UNGEN Community" className="w-full h-32 object-cover rounded-xl border border-black/10 shadow-md" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11.5px] font-semibold">
        <div className="p-3 bg-[#D5E637] rounded-xl border border-black/10 shadow-sm">Open Critiques</div>
        <div className="p-3 bg-white rounded-xl border border-black/10 shadow-sm">Creator Dispatches</div>
        <div className="p-3 bg-[#0655FF] text-white rounded-xl border border-black/10 shadow-sm">Live Gatherings</div>
      </div>
      <div className="p-3 bg-[#1C1C1E] text-white rounded-xl flex items-center justify-between gap-3 shadow-sm">
        <span className="text-[11.5px] text-neutral-300">Looking for multidisciplinary filmmakers, designers &amp; strategists?</span>
        <button type="button" onClick={() => openApp('creators')} className="bg-[#D5E637] text-[#101010] px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer border-0 shrink-0">Explore Creator Network →</button>
      </div>
    </div>
  )
}
