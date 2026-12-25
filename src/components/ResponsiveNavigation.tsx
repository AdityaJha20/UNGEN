import logo from '../assets/ungen-logo.png'
import { MOBILE_SHORTCUTS } from '../config/apps'
import { useOS } from '../state/os'
import type { OSWindow } from '../state/windows'
import { MobileDock } from './Dock'
import { useClock } from './MenuBar'

/** Phone chrome from the Stitch mobile screens: compact header, shortcut pills and scrolling dock. */
export function ResponsiveNavigation({ windows }: { windows: OSWindow[] }) {
  const { openApp } = useOS()
  const time = useClock().split(' · ')[1]
  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-11 z-[60] bg-[#141416]/75 backdrop-blur-xl border-b border-white/15 px-3 flex items-center justify-between text-[12px] text-white">
        <div className="flex items-center gap-2">
          <img src={logo} alt="UNGEN Studios" className="h-[22px] w-auto object-contain block" />
          <span className="font-semibold">OS</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-white/75 text-[11px]">{time}</span>
          <button type="button" onClick={() => openApp('finder')} className="touch-target bg-[#0A84FF] text-white px-2.5 py-0.5 text-[11px] font-medium rounded-md">Apps</button>
        </div>
      </header>
      <div className="fixed bottom-20 left-3 right-3 z-20 flex flex-wrap gap-1.5 justify-center">
        {MOBILE_SHORTCUTS.map(([id, label, style]) => (
          <button key={id} type="button" onClick={() => openApp(id)} className={`touch-target backdrop-blur-xl rounded-full px-3 py-1 text-[11px] font-medium shadow-lg ${style}`}>{label}</button>
        ))}
      </div>
      <MobileDock windows={windows} />
    </>
  )
}
