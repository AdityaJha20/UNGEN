import { memo, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import type { Folder } from '../config/folders'
import type { Point } from '../state/folders'

type Props = {
  folder: Folder
  x: number
  y: number
  selected: boolean
  singleClick: boolean
  /** The desktop scrolls (small phones): a swipe scrolls, so touch must hold before it drags. */
  holdToDrag: boolean
  onSelect: (id: string) => void
  onOpen: (folder: Folder) => void
  onMove: (id: string, to: Point) => void
  onContextMenu: (event: MouseEvent, folder: Folder) => void
}

const DRAG_THRESHOLD = 4
const HOLD_MS = 250

export const DesktopFolder = memo(function DesktopFolder({ folder, x, y, selected, singleClick, holdToDrag, onSelect, onOpen, onMove, onContextMenu }: Props) {
  const ref = useRef<HTMLButtonElement>(null)
  /** Where the folder is while it is being dragged. */
  const [held, setHeld] = useState<Point | null>(null)
  const drag = useRef<{ startX: number; startY: number; at: Point; ready: boolean; timer?: ReturnType<typeof setTimeout> } | null>(null)
  const pointer = useRef({ type: 'mouse', moved: false })

  useEffect(() => {
    // Once a folder is picked up, stop the browser from scrolling with the same finger.
    const el = ref.current!
    const keepStill = (e: TouchEvent) => {
      if (drag.current?.ready && e.cancelable) e.preventDefault()
    }
    el.addEventListener('touchmove', keepStill, { passive: false })
    return () => el.removeEventListener('touchmove', keepStill)
  }, [])

  const stopDrag = () => {
    clearTimeout(drag.current?.timer)
    drag.current = null
    setHeld(null)
  }
  const startDrag = (e: PointerEvent<HTMLButtonElement>) => {
    pointer.current = { type: e.pointerType, moved: false }
    if (e.button !== 0 || !e.isPrimary) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const wait = holdToDrag && e.pointerType === 'touch'
    drag.current = { startX: e.clientX, startY: e.clientY, at: { x, y }, ready: !wait }
    if (wait) {
      drag.current.timer = setTimeout(() => {
        if (!drag.current) return
        drag.current.ready = true
        setHeld({ x, y })
      }, HOLD_MS)
    }
  }
  const moveDrag = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (!pointer.current.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
      if (!d.ready) return stopDrag()
      pointer.current.moved = true
      onSelect(folder.id)
    }
    // Stay inside the visible desktop, between the bar and the dock.
    const { offsetWidth, offsetHeight, parentElement } = e.currentTarget
    const { clientWidth, clientHeight, scrollTop } = parentElement!
    d.at = {
      x: Math.min(clientWidth - offsetWidth, Math.max(0, x + dx)),
      y: Math.min(scrollTop + clientHeight - offsetHeight, Math.max(scrollTop, y + dy)),
    }
    setHeld(d.at)
  }
  const endDrag = () => {
    if (drag.current && pointer.current.moved) onMove(folder.id, drag.current.at)
    stopDrag()
  }

  const at = held ?? { x, y }
  return (
    <button
      ref={ref}
      type="button"
      className={`sticker-folder ${selected ? 'is-selected' : ''} ${held ? 'is-dragging' : ''}`}
      aria-label={`${folder.name} Folder`}
      style={{ left: at.x, top: at.y, zIndex: folder.z, touchAction: holdToDrag ? 'pan-y' : 'none' }}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={stopDrag}
      onClick={e => {
        e.stopPropagation()
        if (pointer.current.moved) return
        // detail is 0 for keyboard and screen-reader activation; touch has no comfortable double-tap.
        if (singleClick || e.detail === 0 || pointer.current.type === 'touch') onOpen(folder)
        else onSelect(folder.id)
      }}
      onDoubleClick={() => !singleClick && !pointer.current.moved && pointer.current.type !== 'touch' && onOpen(folder)}
      onContextMenu={e => {
        // A long touch also asks for the menu; ignore that while the folder is on the move.
        if (drag.current && pointer.current.moved) {
          e.preventDefault()
          e.stopPropagation()
          return
        }
        stopDrag()
        onContextMenu(e, folder)
      }}
    >
      <div className="sf-icon-box">
        <div className="sf-folder-back" aria-hidden="true">
          <div className="sf-folder-tab" />
        </div>
        <div className="sf-folder-front">
          <div className="sf-folder-highlight" aria-hidden="true" />
          <img src={folder.art} alt="" className="sf-art-img" draggable={false} />
        </div>
      </div>
      <span className="sf-label">{folder.name}</span>
      <span className="hotspot-label">{folder.tagline}</span>
    </button>
  )
})
