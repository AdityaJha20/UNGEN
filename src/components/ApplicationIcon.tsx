import manifestoArt from '../assets/folders/starburst.webp'
import type { AppId } from '../config/apps'
import { ICONS } from '../config/icons'

// Finder text tiles from Stitch, for the apps that have no SVG icon there.
const TILES: Partial<Record<AppId, [glyph: string, className: string]>> = {
  standard: ['§', 'bg-[#1C1C1E] text-[#D5E637]'],
  faqs: ['?', 'bg-[#0655FF] text-white'],
  login: ['ID', 'bg-[#FF432E] text-white'],
}

const SAME_ICON: Partial<Record<AppId, AppId>> = { 'gallery-archive': 'gallery', 'brief-board': 'briefs' }

export function ApplicationIcon({ id }: { id: AppId }) {
  const tile = TILES[id]
  if (tile) return <div className={`w-full h-full rounded-lg font-mono text-[12px] font-bold flex items-center justify-center shadow-sm ${tile[1]}`}>{tile[0]}</div>
  if (id === 'manifesto') return <img src={manifestoArt} alt="" className="w-full h-full object-contain" />
  return (
    <svg viewBox="0 0 64 64" fill="none" className="w-full h-full" aria-hidden="true">
      {ICONS[SAME_ICON[id] ?? id]}
    </svg>
  )
}
