import bts from '../assets/images/gallery_bts_set.webp'
import posters from '../assets/images/gallery_culture_posters.webp'
import riso from '../assets/images/gallery_experiment_riso.webp'
import portrait from '../assets/images/gallery_photo_portrait.webp'
import table from '../assets/images/gallery_studio_table.webp'
import { useOS } from '../state/os'

const FRAMES = [
  { src: table, alt: 'Studio Worktable', caption: 'ARC-001 · STUDIO WORKTABLE (CONCEPT)', size: 'col-span-12 md:col-span-7', image: 'h-32', text: 'text-[10px]' },
  { src: bts, alt: '16mm Rig', caption: 'ARC-003 · 16MM CAMERA RIG (BTS)', size: 'col-span-12 md:col-span-5', image: 'h-32', text: 'text-[10px]' },
  { src: portrait, alt: 'Sound Portrait', caption: 'ARC-002 · PHOTOGRAPHY', size: 'col-span-12 md:col-span-4', image: 'h-24', text: 'text-[9.5px]' },
  { src: riso, alt: 'Risograph', caption: 'ARC-005 · EXPERIMENTS', size: 'col-span-12 md:col-span-4', image: 'h-24', text: 'text-[9.5px]', highlight: true },
  { src: posters, alt: 'Culture Wall', caption: 'ARC-007 · ART & CULTURE', size: 'col-span-12 md:col-span-4', image: 'h-24', text: 'text-[9.5px]' },
]

export function Gallery({ focus }: { focus?: string }) {
  const { openApp } = useOS()
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-2.5">
        <div>
          <div className="text-[11px] text-neutral-500 font-medium">UNGEN Studios · Collection 001</div>
          <h2 className="font-headline text-[32px] leading-none m-0 mt-0.5">EXPLORE THE VISUAL WORLD.</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10.5px] bg-[#D5E637] rounded-full px-2.5 py-0.5 font-semibold">{focus === 'Originals' ? 'FILTER: UNGEN ORIGINALS' : 'ALL ARCHIVE'}</span>
          <button type="button" onClick={() => openApp('gallery-archive')} className="bg-[#0655FF] text-white rounded-lg px-3 py-1 text-[11px] font-medium shadow-sm">Full Archive ↗</button>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-2.5">
        {FRAMES.map(f => (
          <div key={f.alt} className={`${f.size} rounded-xl overflow-hidden border bg-white shadow-sm ${f.highlight ? 'border-[#FF432E] ring-2 ring-[#FF432E]/40' : 'border-black/10'}`}>
            <img src={f.src} alt={f.alt} className={`w-full ${f.image} object-cover border-b border-black/10`} />
            <div className={`p-2 font-mono ${f.text} font-semibold`}>{f.caption}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
