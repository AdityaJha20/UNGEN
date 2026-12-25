import manifestoCollage from '../assets/images/manifesto_collage.webp'

export function About() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-5 items-center border-b border-black/10 pb-4">
        <div>
          <span className="text-[10.5px] font-semibold bg-[#101010] text-[#D5E637] inline-block px-2.5 py-0.5 rounded-full mb-2">THE THINKING BEHIND UNGEN</span>
          <h2 className="font-headline text-[36px] leading-none m-0 text-[#101010]">UNGENERATE THE EXPECTED.</h2>
          <p className="text-[13px] text-neutral-700 mt-2 mb-0 leading-relaxed">UNGEN Studios is a creative intelligence studio and independent maker ecosystem built to replace frictionless sameness with human taste, lived tension, and cultural craft.</p>
        </div>
        <img src={manifestoCollage} alt="UNGEN Manifesto" className="w-full h-36 object-cover rounded-xl border border-black/10 shadow-md" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="p-3.5 bg-[#D5E637] rounded-xl border border-black/10 shadow-sm"><div className="font-mono text-[10px] font-semibold">01 / PHILOSOPHY</div><p className="text-[12px] m-0 mt-1">Tools accelerate output, never judgment. Human taste leads every frame.</p></div>
        <div className="p-3.5 bg-[#FF432E] text-[#101010] rounded-xl border border-black/10 shadow-sm"><div className="font-mono text-[10px] font-semibold">02 / HOW WE WORK</div><p className="text-[12px] m-0 mt-1">Strategy, production, and media sit at one table with bespoke indie crews.</p></div>
        <div className="p-3.5 bg-[#0655FF] text-white rounded-xl border border-black/10 shadow-sm"><div className="font-mono text-[10px] font-semibold">03 / ECOSYSTEM</div><p className="text-[12px] m-0 mt-1">UNGEN.AI, Intelligence Suite, and Creators connect makers globally.</p></div>
      </div>
    </div>
  )
}
