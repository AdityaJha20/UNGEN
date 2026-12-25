import { useRef, useState, type KeyboardEvent } from 'react'
import { Modal } from '../components/Modal'
import { ARCHIVE } from '../config/archive'

const COLLECTIONS = ['The Studio', 'Human Stories', 'Visual Experiments', 'Campaign Frames', 'Moving Images', 'Creative Process']
const CATEGORIES = ['ALL', 'STUDIO', 'CREATIVE PRODUCTION', 'PHOTOGRAPHY', 'FILMS & MOTION', 'CAMPAIGNS', 'BEHIND THE SCENES', 'EXPERIMENTS', 'ART & CULTURE']
const pad = (n: number) => String(n).padStart(2, '0')

export function GalleryArchive() {
  const [category, setCategory] = useState('ALL')
  const [collection, setCollection] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [index, setIndex] = useState<number | null>(null)

  const term = query.toLowerCase().trim()
  const items = ARCHIVE.filter(
    it => (category === 'ALL' || it.cat === category) && (!collection || it.col === collection) && `${it.title} ${it.cat} ${it.tags} ${it.desc}`.toLowerCase().includes(term),
  )
  if (sort === 'category') items.sort((a, b) => a.cat.localeCompare(b.cat))
  if (sort === 'title') items.sort((a, b) => a.title.localeCompare(b.title))

  const reset = () => {
    setCategory('ALL')
    setCollection(null)
    setQuery('')
    setSort('featured')
  }

  return (
    <div className="p-4 md:p-7 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-black pb-5">
        <div>
          <div className="font-mono text-[10px] text-muted-paper mb-1">UNGEN STUDIOS / VISUAL ARCHIVE / COLLECTION 001</div>
          <h1 className="font-headline text-[40px] md:text-[54px] leading-none m-0">THE VISUAL ARCHIVE.</h1>
          <p className="text-[14px] text-muted-paper m-0 mt-1.5">A collection of images, moments, experiments and visual stories from the UNGEN universe.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
          <span className="bg-ink text-lime border border-black px-2.5 py-1 font-semibold">{items.length} ARCHIVED VISUALS</span>
          <span className="bg-surface-card text-ink border border-black px-2.5 py-1">CONCEPT ARCHIVE</span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="font-mono text-[9.5px] text-muted-paper uppercase">Featured Concept Collections (Click to filter)</div>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2.5">
          {COLLECTIONS.map(name => (
            <button key={name} type="button" aria-pressed={name === collection} onClick={() => setCollection(name === collection ? null : name)} className={`border border-black p-2.5 text-left cursor-pointer hover:bg-lime ${name === collection ? 'bg-lime' : 'bg-surface-card'}`}>
              <div className="font-mono text-[8.5px] text-muted-paper">CONCEPT</div>
              <div className="font-mono text-[10.5px] font-semibold">{name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 border-y-[1.5px] border-black py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input type="text" aria-label="Search the archive" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search title, category, tags, or description..." className="bg-white border-[1.5px] border-black px-3 py-2 font-mono text-[11px] w-80 max-w-full" />
          <div className="flex items-center gap-2 font-mono text-[10.5px]">
            <label htmlFor="gallerySort" className="text-muted-paper">SORT:</label>
            <select id="gallerySort" value={sort} onChange={e => setSort(e.target.value)} className="bg-white border-[1.5px] border-black px-2.5 py-1.5 font-mono text-[10.5px]">
              <option value="featured">Featured Order</option>
              <option value="category">Category (A–Z)</option>
              <option value="title">Title (A–Z)</option>
            </select>
            <button type="button" onClick={reset} className="bg-paper border border-black px-2.5 py-1.5 font-mono text-[10px] cursor-pointer">Reset</button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map(cat => (
            <button key={cat} type="button" aria-pressed={cat === category} onClick={() => { setCategory(cat); setCollection(null) }} className={`px-2.5 py-1 border border-black font-mono text-[10px] cursor-pointer ${cat === category ? 'bg-lime font-semibold' : 'bg-paper'}`}>
              {cat === 'ALL' ? `ALL (${ARCHIVE.length})` : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5 items-start">
        {items.map((it, i) => (
          <button key={it.id} type="button" onClick={() => setIndex(i)} className={`col-span-12 ${it.span} text-left border-[1.5px] border-black bg-surface-card cursor-pointer group shadow-[5px_5px_0_#000]`}>
            <div className={`relative overflow-hidden border-b-[1.5px] border-black bg-ink ${it.aspect}`}>
              <img src={it.img} alt={it.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform" />
              <span className="absolute top-2 left-2 bg-ink text-lime border border-black px-2 py-0.5 font-mono text-[9px] font-semibold">{it.id} · {it.badge}</span>
            </div>
            <div className="p-3.5 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9px] bg-lime text-ink border border-black px-1.5 py-0.5 font-semibold">{it.cat}</span>
                <span className="font-mono text-[9px] text-muted-paper">{it.col}</span>
              </div>
              <h2 className="font-title text-[18px] font-semibold m-0">{it.title}</h2>
              <p className="text-[11.5px] text-muted-paper m-0">{it.desc}</p>
            </div>
          </button>
        ))}
      </div>

      {items.length === 0 && (
        <div className="border-[1.5px] border-black bg-surface-card p-8 text-center space-y-3">
          <div className="inline-block bg-ink text-lime px-3 py-1 font-mono text-[11px] font-semibold">NO MATCHING ARCHIVE ITEMS</div>
          <p className="text-[13px] text-muted-paper m-0">No visuals match your current search or category filter.</p>
          <button type="button" onClick={reset} className="bg-blue text-paper border border-black px-4 py-2 font-mono text-[11px] cursor-pointer">Reset Archive Filters</button>
        </div>
      )}

      {index !== null && <Lightbox items={items} index={index} onChange={setIndex} onClose={() => setIndex(null)} />}
    </div>
  )
}

type LightboxProps = { items: typeof ARCHIVE; index: number; onChange: (index: number) => void; onClose: () => void }

function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const stage = useRef<HTMLDivElement>(null)
  const it = items[index]
  const step = (by: number) => onChange((index + by + items.length) % items.length)
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
  }
  return (
    <Modal label="Visual archive viewer" className="items-center p-3 md:p-6" onClose={onClose} onKeyDown={onKeyDown}>
      <div className="w-full max-w-5xl bg-paper text-ink border-2 border-black flex flex-col shadow-[10px_10px_0_#000]">
        <div className="h-9 bg-chrome-title border-b-[1.5px] border-black px-3 flex items-center justify-between gap-2 font-mono text-[11px]">
          <span className="truncate">{it.id} — {it.title}</span>
          <div className="flex items-center gap-2 shrink-0">
            {document.fullscreenEnabled && <button type="button" onClick={() => stage.current?.requestFullscreen()} className="bg-paper border border-black px-2 py-0.5 font-mono text-[10px] cursor-pointer">Fullscreen ⛶</button>}
            <button type="button" onClick={onClose} className="bg-red text-ink border border-black px-2.5 py-0.5 font-mono text-[10px] font-semibold cursor-pointer">Close ×</button>
          </div>
        </div>
        <div ref={stage} className="bg-ink p-5 flex items-center justify-center max-h-[65vh]">
          <img src={it.img} alt={it.title} className="max-h-[58vh] max-w-full object-contain border border-paper/30" />
        </div>
        <div className="p-5 border-t-[1.5px] border-black flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
              <span className="bg-ink text-lime px-2 py-0.5 font-semibold">{pad(index + 1)} / {pad(items.length)}</span>
              <span className="bg-lime text-ink border border-black px-2 py-0.5 font-semibold">{it.cat}</span>
              <span className="text-muted-paper">Concept Collection: {it.col}</span>
            </div>
            <h2 className="font-title text-[22px] font-semibold m-0">{it.title}</h2>
            <p className="text-[12.5px] text-muted-paper m-0">{it.desc}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0 font-mono text-[11px]">
            <button type="button" onClick={() => step(-1)} className="bg-paper border-[1.5px] border-black px-3.5 py-2 cursor-pointer hover:bg-lime">← Prev</button>
            <button type="button" onClick={() => step(1)} className="bg-blue text-paper border-[1.5px] border-black px-3.5 py-2 cursor-pointer">Next →</button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
