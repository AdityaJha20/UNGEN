import { useEffect, useRef, type KeyboardEventHandler, type ReactNode } from 'react'

type Props = { label: string; className?: string; onClose: () => void; onKeyDown?: KeyboardEventHandler; children: ReactNode }

/** Full-screen overlay on the native <dialog>, which supplies the focus trap and Escape handling. */
export function Modal({ label, className = '', onClose, onKeyDown, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={`m-0 w-screen h-dvh max-w-none max-h-none bg-black/45 backdrop-blur-sm flex justify-center ${className}`}
      onCancel={e => {
        e.preventDefault()
        onClose()
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
      onKeyDown={onKeyDown}
    >
      {children}
    </dialog>
  )
}
