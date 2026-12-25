import { memo, useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import type { Folder } from '../config/folders'

type Props = {
  folder: Folder
  selected: boolean
  singleClick: boolean
  onSelect: (id: string) => void
  onOpen: (folder: Folder) => void
  onContextMenu: (event: MouseEvent, folder: Folder) => void
}

const DRAG_THRESHOLD = 4
const MENU_BAR_HEIGHT = 28

export const DesktopFolder = memo(function DesktopFolder({ folder, selected, singleClick, onSelect, onOpen, onContextMenu }: Props) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number; y: number; originX: number; originY: number; moved: boolean } | null>(null)
  const pointer = useRef({ type: 'mouse', moved: false })

  const startDrag = (e: PointerEvent<HTMLButtonElement>) => {
    pointer.current = { type: e.pointerType, moved: false }
    // On small screens folders sit in a scrolling grid, so there is nothing to drag.
    const free = getComputedStyle(e.currentTarget).position === 'absolute'
    if (e.button !== 0 || !free) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const rect = e.currentTarget.getBoundingClientRect()
    drag.current = { x: e.clientX - offset.x, y: e.clientY - offset.y, originX: rect.left - offset.x, originY: rect.top - offset.y, moved: false }
  }
  const moveDrag = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current
    if (!d) return
    const x = e.clientX - d.x
    const y = e.clientY - d.y
    if (!d.moved) {
      if (Math.hypot(x - offset.x, y - offset.y) < DRAG_THRESHOLD) return
      d.moved = pointer.current.moved = true
      setDragging(true)
      onSelect(folder.id)
    }
    // Keep the folder between the menu bar and the bottom edge.
    const { offsetWidth, offsetHeight } = e.currentTarget
    setOffset({
      x: Math.min(innerWidth - offsetWidth - d.originX, Math.max(-d.originX, x)),
      y: Math.min(innerHeight - offsetHeight - d.originY, Math.max(MENU_BAR_HEIGHT - d.originY, y)),
    })
  }
  const endDrag = () => {
    drag.current = null
    setDragging(false)
  }

  return (
    <button
      type="button"
      className={`sticker-folder ${selected ? 'is-selected' : ''}`}
      aria-label={`${folder.name} Folder`}
      style={{ left: `calc(${folder.left}% + ${offset.x}px)`, top: `calc(${folder.top}% + ${offset.y}px)`, zIndex: dragging ? 26 : folder.z }}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={e => {
        e.stopPropagation()
        if (pointer.current.moved) return
        // detail is 0 for keyboard and screen-reader activation; touch has no comfortable double-tap.
        if (singleClick || e.detail === 0 || pointer.current.type === 'touch') onOpen(folder)
        else onSelect(folder.id)
      }}
      onDoubleClick={() => !singleClick && pointer.current.type !== 'touch' && onOpen(folder)}
      onContextMenu={e => onContextMenu(e, folder)}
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
