import { useCallback, useMemo, useState, useSyncExternalStore } from 'react'
import { FOLDERS } from '../config/folders'

export type Point = { x: number; y: number }
/** Positions the user chose, as fractions (0–1) of the free space so they adapt to any screen size. */
type Saved = Record<string, Point>

const STORAGE_KEY = 'ungen-os:folder-positions'
const SIZE = 122
// The visible part of a folder (artwork and label). Two folders closer than this would overlap.
const MIN_X = 108
const MIN_Y = 110

/** Space kept clear for the bar above and the dock (plus shortcut pills on phones) below. */
const area = (mobile: boolean) => (mobile ? { top: 44, bottom: 116 } : { top: 36, bottom: 68 })

/** Default spots, relative to the free area: the 16:9 Stitch collage, or rows on screens too small for it. */
function defaults(width: number, height: number, mobile: boolean): Point[] {
  const { top } = area(mobile)
  if (!mobile && width >= 1000 && height >= 563) {
    const stageW = Math.min(width, (height * 16) / 9)
    const stageH = (stageW * 9) / 16
    return FOLDERS.map(f => ({ x: (width - stageW) / 2 + (f.left / 100) * stageW, y: (height - stageH) / 2 + (f.top / 100) * stageH - top }))
  }
  if (mobile) {
    const columns = Math.max(1, Math.floor((width - 16) / 112))
    const cell = (width - 16) / columns
    return FOLDERS.map((_, i) => ({ x: 8 + cell * (i % columns) + (cell - SIZE) / 2, y: 18 + Math.floor(i / columns) * (SIZE + 12) }))
  }
  const columns = Math.floor((width - 28) / (SIZE + 12))
  const space = (width - 28 - columns * (SIZE + 12)) / (columns + 1)
  return FOLDERS.map((_, i) => ({ x: 20 + space + (i % columns) * (SIZE + 12 + space), y: 20 + Math.floor(i / columns) * (SIZE + 24) }))
}

/** The closest spot to `wanted` that is inside the limits and overlaps nothing. */
function nearestFree(wanted: Point, others: Point[], maxX: number, maxY: number): Point {
  const start = { x: Math.min(maxX, Math.max(0, wanted.x)), y: Math.min(maxY, Math.max(0, wanted.y)) }
  const isFree = (p: Point) => others.every(o => Math.abs(o.x - p.x) > MIN_X - 0.5 || Math.abs(o.y - p.y) > MIN_Y - 0.5)
  if (isFree(start)) return start
  // The closest free spot always lies on the edge of a neighbour or of the desktop.
  const xs = [start.x, 0, maxX, ...others.flatMap(o => [o.x - MIN_X, o.x + MIN_X])].filter(x => x >= 0 && x <= maxX)
  const ys = [start.y, 0, maxY, ...others.flatMap(o => [o.y - MIN_Y, o.y + MIN_Y])].filter(y => y >= 0 && y <= maxY)
  const distance = (p: Point) => Math.hypot(p.x - start.x, p.y - start.y)
  const spots = xs.flatMap(x => ys.map(y => ({ x, y }))).filter(isFree)
  return spots.reduce((best, p) => (distance(p) < distance(best) ? p : best), spots[0] ?? start)
}

function layout(width: number, height: number, mobile: boolean, saved: Saved) {
  const { top, bottom } = area(mobile)
  const visible = height - top - bottom
  const spots = defaults(width, height, mobile)
  const canvas = Math.max(visible, ...spots.map(p => p.y + SIZE))
  const maxX = width - SIZE
  const maxY = canvas - SIZE
  const wanted = Object.fromEntries(FOLDERS.map((f, i) => [f.id, saved[f.id] ? { x: saved[f.id].x * maxX, y: saved[f.id].y * maxY } : spots[i]]))
  const positions: Record<string, Point> = {}
  // Folders the user placed keep their spot first; the rest fit in around them.
  for (const f of [...FOLDERS].sort((a, b) => Number(b.id in saved) - Number(a.id in saved))) {
    positions[f.id] = nearestFree(wanted[f.id], Object.values(positions), maxX, maxY)
  }
  return { top, bottom, canvas, scrolls: canvas > visible, maxX, maxY, wanted, positions }
}

function load(): Saved {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    const valid = (n: unknown) => typeof n === 'number' && n >= 0 && n <= 1
    return Object.fromEntries(FOLDERS.flatMap(({ id }) => (valid(data?.[id]?.x) && valid(data[id].y) ? [[id, { x: data[id].x, y: data[id].y }]] : [])))
  } catch {
    return {}
  }
}

function store(saved: Saved) {
  try {
    if (Object.keys(saved).length) localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage can be blocked or full; the arrangement then lasts until the page closes.
  }
}

const onResize = (notify: () => void) => {
  addEventListener('resize', notify)
  return () => removeEventListener('resize', notify)
}

export function useFolderLayout(mobile: boolean) {
  const width = useSyncExternalStore(onResize, () => document.documentElement.clientWidth)
  const height = useSyncExternalStore(onResize, () => document.documentElement.clientHeight)
  const [saved, setSaved] = useState(load)
  const current = useMemo(() => layout(width, height, mobile, saved), [width, height, mobile, saved])

  const moveFolder = useCallback(
    (id: string, to: Point) => {
      const { positions, wanted, maxX, maxY } = current
      const others = FOLDERS.filter(f => f.id !== id)
      const spot = nearestFree(to, others.map(f => positions[f.id]), maxX, maxY)
      const next = { ...saved, [id]: { x: spot.x / maxX, y: spot.y / maxY } }
      // A folder shown away from its own spot (small screen) is saved where it is, so this move cannot shift it.
      for (const f of others) {
        const p = positions[f.id]
        if (p.x !== wanted[f.id].x || p.y !== wanted[f.id].y) next[f.id] = { x: p.x / maxX, y: p.y / maxY }
      }
      setSaved(next)
      store(next)
    },
    [current, saved],
  )
  const resetFolders = useCallback(() => {
    setSaved({})
    store({})
  }, [])

  return { ...current, moveFolder, resetFolders }
}
