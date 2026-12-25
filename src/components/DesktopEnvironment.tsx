import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useState, type MouseEvent } from 'react'
import { getApp, isAppId, WINDOW, type AppId } from '../config/apps'
import { FOLDERS, WALLPAPER, type Folder } from '../config/folders'
import { IconGradients } from '../config/icons'
import { useFolderLayout } from '../state/folders'
import { OSContext, useMediaQuery } from '../state/os'
import { activeWindow, windowReducer } from '../state/windows'
import { ContextMenu, type ContextMenuState } from './ContextMenu'
import { DesktopFolder } from './DesktopFolder'
import { Dock } from './Dock'
import { MenuBar } from './MenuBar'
import { ResponsiveNavigation } from './ResponsiveNavigation'
import { SearchInterface } from './SearchInterface'
import { ShareDialog } from './ShareDialog'
import { WindowManager } from './WindowManager'

const MOBILE_QUERY = '(max-width: 767px), (max-height: 499px)'

export function DesktopEnvironment() {
  const mobile = useMediaQuery(MOBILE_QUERY)
  const [windows, dispatch] = useReducer(windowReducer, [])
  const [selected, setSelected] = useState<string | null>(null)
  const [taglines, setTaglines] = useState(false)
  const [exploreOpen, setExploreOpen] = useState(false)
  const [menu, setMenu] = useState<ContextMenuState | null>(null)
  const [overlay, setOverlay] = useState<'search' | 'share' | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const active = activeWindow(windows)
  const desktop = useFolderLayout(mobile)

  const openCount = useRef(0)
  useEffect(() => {
    openCount.current = windows.length
  }, [windows])

  const openApp = useCallback((id: AppId, focus?: string) => {
    const step = openCount.current % WINDOW.cascade
    const width = Math.min(getApp(id).width ?? WINDOW.width, innerWidth - 28)
    dispatch({
      type: 'open',
      id,
      focus,
      x: Math.min(WINDOW.x + step * WINDOW.stepX, innerWidth - width - 14),
      y: WINDOW.y + step * WINDOW.stepY,
      solo: matchMedia(MOBILE_QUERY).matches,
    })
  }, [])

  const showToast = useCallback((message: string) => {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 3200)
  }, [])

  const actions = useMemo(() => ({ openApp, showToast }), [openApp, showToast])
  const openFolder = useCallback((folder: Folder) => openApp(folder.app, folder.focus), [openApp])
  const folderInfo = useCallback((folder: Folder) => showToast(`${folder.name} Folder · Macintosh HD`), [showToast])
  const toggleTaglines = useCallback(() => setTaglines(on => !on), [])

  const closeMenus = () => {
    setExploreOpen(false)
    setMenu(null)
    setSelected(null)
  }

  const share = () => {
    if (!navigator.share) return setOverlay('share')
    navigator.share({ title: 'UNGEN OS', text: 'UNGEN OS — The Creative World Is Your Desktop', url: location.href }).catch((error: DOMException) => {
      if (error.name !== 'AbortError') setOverlay('share')
    })
  }

  const openMenu = useCallback((e: MouseEvent, items: ContextMenuState['items']) => {
    e.preventDefault()
    e.stopPropagation()
    setExploreOpen(false)
    setMenu({ x: e.clientX, y: e.clientY, items })
  }, [])

  const openFolderMenu = useCallback(
    (e: MouseEvent, folder: Folder) => {
      setSelected(folder.id)
      openMenu(e, [
        { label: 'Open Folder', shortcut: '⌘O', onSelect: () => openFolder(folder) },
        { label: 'Toggle Folder Taglines', onSelect: toggleTaglines },
        'separator',
        { label: 'Get Info', shortcut: '⌘I', onSelect: () => folderInfo(folder) },
      ])
    },
    [openMenu, openFolder, toggleTaglines, folderInfo],
  )

  const openDesktopMenu = (e: MouseEvent) => {
    // Keep the browser's own menu (copy, paste) inside windows and dialogs.
    if ((e.target as Element).closest('.os-window, .mobile-panel, dialog')) return
    openMenu(e, [
      { label: 'Open Finder', onSelect: () => openApp('finder') },
      { label: 'Spotlight Search', shortcut: '⌘K', onSelect: () => setOverlay('search') },
      'separator',
      { label: 'Toggle Folder Taglines', onSelect: toggleTaglines },
      { label: 'Reset Desktop Arrangement', onSelect: desktop.resetFolders },
      { label: 'Share UNGEN OS…', onSelect: share },
    ])
  }

  // Layout effect: shortcuts must work as soon as the desktop is on screen.
  useLayoutEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (key === 'escape') {
        setExploreOpen(false)
        setMenu(null)
        setSelected(null)
      }
      if (!e.metaKey && !e.ctrlKey) return
      if (key === 'k') {
        e.preventDefault()
        setOverlay(current => (current === 'search' ? null : 'search'))
      }
      const folder = FOLDERS.find(f => f.id === selected)
      if (folder && (key === 'o' || key === 'i')) {
        e.preventDefault()
        setMenu(null)
        if (key === 'o') openFolder(folder)
        else folderInfo(folder)
      }
    }
    addEventListener('keydown', onKeyDown)
    return () => removeEventListener('keydown', onKeyDown)
  }, [selected, openFolder, folderInfo])

  // Deep link, as the Stitch mobile screens do: /?app=work
  useEffect(() => {
    const id = new URLSearchParams(location.search).get('app')
    if (isAppId(id)) openApp(id)
  }, [openApp])

  return (
    <OSContext value={actions}>
      <div className={taglines ? 'hotspots-active' : ''} onClick={closeMenus} onContextMenu={openDesktopMenu}>
        <IconGradients />
        {mobile ? (
          <ResponsiveNavigation windows={windows} />
        ) : (
          <MenuBar
            activeLabel={active ? getApp(active.id).title.split('—')[0].trim() : 'UNGEN OS'}
            exploreOpen={exploreOpen}
            onToggleExplore={() => {
              setMenu(null)
              setExploreOpen(open => !open)
            }}
            onToggleTaglines={toggleTaglines}
            onSearch={() => setOverlay('search')}
          />
        )}
        <main className="desktop-viewport" style={{ background: WALLPAPER }} aria-label="UNGEN OS Interactive Desktop">
          <div className="hotspot-layer" style={{ top: desktop.top, bottom: desktop.bottom, overflowY: desktop.scrolls ? 'auto' : 'visible' }} role="region" aria-label="Desktop folders">
            {FOLDERS.map(f => (
              <DesktopFolder
                key={f.id}
                folder={f}
                {...desktop.positions[f.id]}
                selected={f.id === selected}
                singleClick={mobile}
                holdToDrag={desktop.scrolls}
                onSelect={setSelected}
                onOpen={openFolder}
                onMove={desktop.moveFolder}
                onContextMenu={openFolderMenu}
              />
            ))}
            {desktop.scrolls && <div style={{ height: desktop.canvas + 18 }} aria-hidden="true" />}
          </div>
        </main>
        <WindowManager windows={windows} activeId={active?.id} mobile={mobile} dispatch={dispatch} />
        {!mobile && <Dock windows={windows} />}
        {menu && <ContextMenu {...menu} />}
        {overlay === 'search' && <SearchInterface onClose={() => setOverlay(null)} />}
        {overlay === 'share' && <ShareDialog onClose={() => setOverlay(null)} />}
        <div role="status">
          {toast && <div className="fixed top-12 right-4 z-[80] max-w-[calc(100vw-32px)] bg-[#1C1C1E]/90 backdrop-blur-xl text-white border border-white/20 rounded-xl px-4 py-2.5 text-[12px] font-medium shadow-2xl">{toast}</div>}
        </div>
      </div>
    </OSContext>
  )
}
