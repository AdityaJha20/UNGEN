export function Media() {
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">Listen · Watch · Discover</div>
          <h2 className="font-headline text-[32px] leading-none m-0 mt-0.5">TUNE INTO UNGEN.</h2>
        </div>
        <span className="text-[10.5px] bg-[#FF432E] text-white rounded-full px-2.5 py-0.5 font-semibold">Upcoming Formats</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div id="media-audio" className="p-4 bg-[#1C1C1E] text-white rounded-xl border border-black/15 space-y-2 shadow-sm">
          <span className="font-mono text-[9.5px] text-[#D5E637]">PODCAST &amp; AUDIO · IN PREPARATION</span>
          <h3 className="font-title text-[17px] font-bold m-0">The Un-Generative Sessions</h3>
          <p className="text-[12px] text-neutral-300 m-0">Long-form audio conversations with independent directors, sound artists, and cultural researchers. No published episodes yet — pilot format in development.</p>
        </div>
        <div className="p-4 bg-white text-[#101010] rounded-xl border border-black/10 space-y-2 shadow-sm">
          <span className="font-mono text-[9.5px] bg-[#0655FF] text-white px-2 py-0.5 rounded-full">FILM REEL · CONCEPT</span>
          <h3 className="font-title text-[17px] font-bold m-0">Studio Vision Anthology</h3>
          <p className="text-[12px] text-neutral-600 m-0">Short observational films and behind-the-scenes studio dispatches from independent crews.</p>
        </div>
      </div>
    </div>
  )
}
