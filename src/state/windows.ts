import type { AppId } from '../config/apps'

export type OSWindow = { id: AppId; focus?: string; x: number; y: number; z: number; minimized: boolean; maximized: boolean }

export type WindowAction =
  | { type: 'open'; id: AppId; focus?: string; x: number; y: number; solo: boolean }
  | { type: 'close' | 'minimize' | 'toggleMax' | 'focus'; id: AppId }
  | { type: 'move'; id: AppId; x: number; y: number }

const nextZ = (windows: OSWindow[]) => Math.max(0, ...windows.map(w => w.z)) + 1

export const activeWindow = (windows: OSWindow[]) =>
  windows.filter(w => !w.minimized).reduce<OSWindow | undefined>((top, w) => (!top || w.z > top.z ? w : top), undefined)

export function windowReducer(windows: OSWindow[], action: WindowAction): OSWindow[] {
  const patch = (changes: Partial<OSWindow>) => windows.map(w => (w.id === action.id ? { ...w, ...changes } : w))
  switch (action.type) {
    case 'open': {
      const { id, focus, x, y, solo } = action
      const others = solo ? windows.map(w => ({ ...w, minimized: w.id !== id })) : windows
      const z = nextZ(windows)
      return windows.some(w => w.id === id)
        ? others.map(w => (w.id === id ? { ...w, minimized: false, focus: focus ?? w.focus, z } : w))
        : [...others, { id, focus, x, y, z, minimized: false, maximized: false }]
    }
    case 'close':
      return windows.filter(w => w.id !== action.id)
    case 'minimize':
      return patch({ minimized: true })
    case 'toggleMax':
      return patch({ maximized: !windows.find(w => w.id === action.id)?.maximized, z: nextZ(windows) })
    case 'focus':
      return activeWindow(windows)?.id === action.id ? windows : patch({ z: nextZ(windows) })
    case 'move':
      return patch({ x: action.x, y: action.y })
  }
}
