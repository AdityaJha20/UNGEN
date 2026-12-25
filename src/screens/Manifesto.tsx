import { useOS } from '../state/os'

export function Manifesto() {
  const { openApp } = useOS()
  return (
    <div className="space-y-4 bg-[#1C1C1E] text-[#F4F2ED] p-5 rounded-xl border border-black/15 shadow-md">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] text-[#D5E637]">UNGEN MANIFESTO / CREATIVE DECLARATION</span>
        <span className="text-[10px] bg-[#FF43B4] text-[#101010] rounded-full px-2.5 py-0.5 font-semibold">MANIFESTO 01</span>
      </div>
      <h2 className="font-headline text-[38px] leading-none m-0">UNGENERATE THE EXPECTED.</h2>
      <p className="text-[13px] text-neutral-300 m-0 leading-relaxed">We reject frictionless sameness. UNGEN exists for brands and independent makers who believe culture is built by human taste, lived tension, and fearless craft — never by average templates.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
        <div className="p-3 bg-[#D5E637] text-[#101010] rounded-xl"><div className="font-mono text-[10px] font-bold">01 / TASTE FIRST</div><p className="text-[11.5px] m-0 mt-1">Algorithms remix the past; human curiosity invents what comes next.</p></div>
        <div className="p-3 bg-[#0655FF] text-white rounded-xl"><div className="font-mono text-[10px] font-bold">02 / LIVE TENSION</div><p className="text-[11.5px] m-0 mt-1">Sharp strategy and raw production belong in the same room.</p></div>
        <div className="p-3 bg-[#FF432E] text-white rounded-xl"><div className="font-mono text-[10px] font-bold">03 / OPEN CRAFT</div><p className="text-[11.5px] m-0 mt-1">Independent directors, writers, and researchers working without agency bloat.</p></div>
      </div>
      <div className="flex items-center gap-2 pt-1">
        <button type="button" onClick={() => openApp('about')} className="bg-white text-[#101010] px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer border-0">About UNGEN →</button>
        <button type="button" onClick={() => openApp('ungeneration')} className="bg-[#D5E637] text-[#101010] px-3 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer border-0">Explore UNGENERATION →</button>
      </div>
    </div>
  )
}
