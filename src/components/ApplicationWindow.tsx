import { memo, useEffect, useLayoutEffect, useRef, type Dispatch, type PointerEvent } from 'react'
import { getApp, SIDEBAR, WINDOW, type AppId } from '../config/apps'
import { SCREENS } from '../screens'
import { useOS } from '../state/os'
import type { OSWindow, WindowAction } from '../state/windows'
import { ErrorBoundary } from './ErrorBoundary'

type Props = { window: OSWindow; active: boolean; mobile: boolean; dispatch: Dispatch<WindowAction> }

// Memoised so dragging a window never re-renders its contents.
const AppScreen = memo(function AppScreen({ id, focus }: { id: AppId; focus?: string }) {
  const Screen = SCREENS[id]
  return (
    <ErrorBoundary>
      <Screen focus={focus} />
    </ErrorBoundary>
  )
})

const Sidebar = memo(function Sidebar({ activeId }: { activeId: AppId }) {
  const { openApp } = useOS()
  return (
    <div className="win-sidebar">
      <div className="win-sidebar-title">Favorites</div>
      {SIDEBAR.map(([id, label]) => (
        <button key={id} type="button" onClick={() => openApp(id)} className={`win-side-item ${id === activeId ? 'is-active' : ''}`} aria-current={id === activeId ? 'page' : undefined}>
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
})

const DOCK_SPACE = 70

export function ApplicationWindow({ window: win, active, mobile, dispatch }: Props) {
  const { id, focus, x, y, z, minimized, maximized } = win
  const app = getApp(id)
  const ref = useRef<HTMLElement>(null)
  const grab = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (active && !ref.current?.contains(document.activeElement)) ref.current?.focus({ preventScroll: true })
  }, [active])

  // Before a new window is first shown, raise it if it would open partly behind the dock.
  useLayoutEffect(() => {
    if (mobile) return
    let placed = y
    const fit = () => {
      const el = ref.current
      if (!el || el.offsetTop !== placed) return
      const top = Math.max(WINDOW.y, innerHeight - DOCK_SPACE - el.offsetHeight)
      if (placed <= top) return
      placed = top
      dispatch({ type: 'move', id, x, y: top })
    }
    fit()
    document.fonts.ready.then(fit) // Fonts can arrive later and make the window taller.
  }, []) // Only when it opens; later moves are the user's.

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || maximized || (e.target as Element).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    grab.current = { x: e.clientX - ref.current!.offsetLeft, y: e.clientY - ref.current!.offsetTop }
  }
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (grab.current) dispatch({ type: 'move', id, x: Math.max(8, e.clientX - grab.current.x), y: Math.max(40, e.clientY - grab.current.y) })
  }
  const endDrag = () => {
    grab.current = null
  }

  const state = `${active ? '' : 'is-inactive'} ${minimized ? 'is-minimized' : ''} ${maximized ? 'is-maximized' : ''}`
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label={app.title}
      className={mobile ? `mobile-panel ${state}` : `os-window ${state}`}
      style={mobile ? { zIndex: z } : { zIndex: z, left: `min(${x}px, 100vw - 90px)`, top: `min(${y}px, 100dvh - 110px)`, width: `min(${app.width ?? WINDOW.width}px, 100vw - 28px)` }}
      onPointerDown={() => dispatch({ type: 'focus', id })}
    >
      {mobile ? (
        <div className="h-11 shrink-0 bg-[#ECECF0]/90 text-[#1C1C1E] border-b border-black/10 px-4 flex items-center justify-between text-[12px] rounded-t-2xl">
          <span className="font-semibold truncate pr-3">{app.title}</span>
          <button type="button" onClick={() => dispatch({ type: 'close', id })} aria-label="Close" className="touch-target shrink-0 bg-[#FF5F57] text-white rounded-full w-6 h-6 flex items-center justify-center text-[12px] font-bold">×</button>
        </div>
      ) : (
        <div className="win-titlebar" onPointerDown={startDrag} onPointerMove={drag} onPointerUp={endDrag} onPointerCancel={endDrag} onDoubleClick={e => !(e.target as Element).closest('button') && dispatch({ type: 'toggleMax', id })}>
          <div className="traffic-lights">
            <button type="button" onClick={() => dispatch({ type: 'close', id })} className="tl-btn tl-close" aria-label="Close">×</button>
            <button type="button" onClick={() => dispatch({ type: 'minimize', id })} className="tl-btn tl-min" aria-label="Minimize">−</button>
            <button type="button" onClick={() => dispatch({ type: 'toggleMax', id })} className="tl-btn tl-max" aria-label={maximized ? 'Restore' : 'Maximize'}>+</button>
          </div>
          <span className="text-[12.5px] font-semibold truncate px-3">{app.title}</span>
          <span className="text-[10.5px] text-neutral-500 font-mono shrink-0">{app.subtitle}</span>
        </div>
      )}
      <div className="win-main">
        {!mobile && !app.fullBleed && <Sidebar activeId={id} />}
        <div className={`win-body ${app.fullBleed ? 'is-full-bleed' : ''}`}><AppScreen id={id} focus={focus} /></div>
      </div>
      {!mobile && (
        <div className="win-status">
          <span>Macintosh HD · {app.subtitle}</span>
          <span>UNGEN OS</span>
        </div>
      )}
    </section>
  )
}
