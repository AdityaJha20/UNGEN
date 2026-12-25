import { useRef } from 'react'
import { SHARE_URL } from '../config/apps'
import { useOS } from '../state/os'
import { Modal } from './Modal'

export function ShareDialog({ onClose }: { onClose: () => void }) {
  const { showToast } = useOS()
  const input = useRef<HTMLInputElement>(null)
  const copy = async () => {
    input.current?.select()
    try {
      await navigator.clipboard.writeText(SHARE_URL)
      showToast('Link copied to clipboard.')
    } catch {
      showToast(`Could not copy automatically. The link is ${SHARE_URL}`)
    }
    onClose()
  }
  return (
    <Modal label="Share UNGEN OS" className="items-center" onClose={onClose}>
      <div className="w-[420px] max-w-[90vw] bg-[#F5F5F7]/95 backdrop-blur-2xl border border-white/50 rounded-2xl p-5 space-y-3 shadow-2xl">
        <div className="flex items-center justify-between text-[13px] font-semibold text-[#1C1C1E]"><span>Share UNGEN OS</span><button type="button" onClick={onClose} aria-label="Close" className="bg-black/10 hover:bg-black/20 text-[#1C1C1E] border-0 rounded-full w-6 h-6 text-[12px] cursor-pointer">×</button></div>
        <p className="text-[12.5px] m-0 text-neutral-600">Share the UNGEN OS interactive creative desktop.</p>
        <div className="flex gap-2">
          <input ref={input} type="text" readOnly aria-label="Share link" value={SHARE_URL} className="flex-1 min-w-0 bg-white border border-black/15 rounded-lg px-2.5 py-1.5 text-[12px]" />
          <button type="button" onClick={copy} className="bg-[#0A84FF] text-white border-0 rounded-lg px-3.5 py-1.5 text-[12px] font-medium cursor-pointer">Copy Link</button>
        </div>
      </div>
    </Modal>
  )
}
