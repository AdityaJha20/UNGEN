import { createContext, useContext, useSyncExternalStore } from 'react'
import type { AppId } from '../config/apps'

export type OSActions = {
  openApp: (id: AppId, focus?: string) => void
  showToast: (message: string) => void
}

export const OSContext = createContext<OSActions | null>(null)

export function useOS() {
  const actions = useContext(OSContext)
  if (!actions) throw new Error('useOS must be used inside <DesktopEnvironment>')
  return actions
}

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    notify => {
      const list = matchMedia(query)
      list.addEventListener('change', notify)
      return () => list.removeEventListener('change', notify)
    },
    () => matchMedia(query).matches,
  )
}
