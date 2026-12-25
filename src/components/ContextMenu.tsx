import { useEffect, useRef, type KeyboardEvent } from 'react'

export type ContextMenuItem = { label: string; shortcut?: string; onSelect: () => void } | 'separator'
export type ContextMenuState = { x: number; y: number; items: ContextMenuItem[] }

export function ContextMenu({ x, y, items }: ContextMenuState) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => ref.current?.querySelector('button')?.focus(), [items])
  const moveFocus = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const buttons = [...ref.current!.querySelectorAll('button')]
    const next = buttons.indexOf(document.activeElement as HTMLButtonElement) + step
    buttons.at(next % buttons.length)?.focus()
  }
  return (
    <div ref={ref} role="menu" onKeyDown={moveFocus} className="mac-context-menu" style={{ left: Math.max(0, Math.min(x, innerWidth - 210)), top: Math.max(0, Math.min(y, innerHeight - 170)) }}>
      {items.map((item, i) =>
        item === 'separator' ? (
          <div key={i} className="mac-ctx-sep" role="separator" />
        ) : (
          <button key={i} type="button" role="menuitem" className="mac-ctx-item" onClick={item.onSelect}>
            <span>{item.label}</span>
            {item.shortcut && <span className="text-white/50">{item.shortcut}</span>}
          </button>
        ),
      )}
    </div>
  )
}
