import strategyCollage from '../assets/images/strategy_collage.webp'
import productionCollage from '../assets/images/production_collage.webp'
import signalsCollage from '../assets/images/signals_collage.webp'

export function Work() {
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-3">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">Portfolio · Concept Case Studies</div>
          <h2 className="font-headline text-[34px] leading-none m-0 mt-0.5">WE MAKE IDEAS VISIBLE.</h2>
        </div>
        <span className="text-[10.5px] bg-[#101010] text-[#D5E637] px-2.5 py-0.5 rounded-full font-medium">Concept Archive</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div className="rounded-xl border border-black/10 bg-white overflow-hidden shadow-sm">
          <img src={strategyCollage} alt="Human Signal" className="w-full h-28 object-cover border-b border-black/10" />
          <div className="p-3"><span className="font-mono text-[9.5px] bg-[#0655FF] text-white px-2 py-0.5 rounded-full">BRANDING · CONCEPT</span><h3 className="font-title text-[15px] font-bold m-0 mt-2">Human Signal</h3><p className="text-[11.5px] text-neutral-600 m-0 mt-1">Audio-first cultural positioning &amp; launch architecture.</p></div>
        </div>
        <div className="rounded-xl border border-black/10 bg-white overflow-hidden shadow-sm">
          <img src={productionCollage} alt="Ordinary Is Over" className="w-full h-28 object-cover border-b border-black/10" />
          <div className="p-3"><span className="font-mono text-[9.5px] bg-[#FF432E] text-white px-2 py-0.5 rounded-full font-semibold">FILM · CONCEPT</span><h3 className="font-title text-[15px] font-bold m-0 mt-2">Ordinary Is Over</h3><p className="text-[11.5px] text-neutral-600 m-0 mt-1">16mm manifesto film &amp; street print series.</p></div>
        </div>
        <div className="rounded-xl border border-black/10 bg-white overflow-hidden shadow-sm">
          <img src={signalsCollage} alt="Signals in Motion" className="w-full h-28 object-cover border-b border-black/10" />
          <div className="p-3"><span className="font-mono text-[9.5px] bg-[#D5E637] text-[#101010] px-2 py-0.5 rounded-full font-semibold">CAMPAIGN · CONCEPT</span><h3 className="font-title text-[15px] font-bold m-0 mt-2">Signals in Motion</h3><p className="text-[11.5px] text-neutral-600 m-0 mt-1">Continuous creator-led cultural dispatches.</p></div>
        </div>
      </div>
    </div>
  )
}
