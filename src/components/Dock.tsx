import { DOCK, getApp, type AppId } from '../config/apps'
import { useOS } from '../state/os'
import type { OSWindow } from '../state/windows'
import { ApplicationIcon } from './ApplicationIcon'

type Props = { windows: OSWindow[] }

const docked = new Set<AppId>([...DOCK.main, ...DOCK.utilities])
/** Running apps without a permanent dock slot; they need one or a minimised window could never be restored. */
const runningExtras = (windows: OSWindow[]) => windows.map(w => w.id).filter(id => !docked.has(id))

function RunningDot({ window }: { window?: OSWindow }) {
  return window ? <span className={`dock-dot ${window.minimized ? 'is-min' : ''}`} /> : null
}

function DockItem({ id, window }: { id: AppId; window?: OSWindow }) {
  const { openApp } = useOS()
  const { name } = getApp(id)
  return (
    <button type="button" className="dock-item" onClick={() => openApp(id)} aria-label={window ? `${name}, ${window.minimized ? 'minimised' : 'running'}` : name}>
      <span className="dock-tip">{name}</span>
      <div className="dock-icon-wrap"><ApplicationIcon id={id} /></div>
      <RunningDot window={window} />
    </button>
  )
}

export function Dock({ windows }: Props) {
  const item = (id: AppId) => <DockItem key={id} id={id} window={windows.find(w => w.id === id)} />
  const extras = runningExtras(windows)
  return (
    <nav className="os-dock" aria-label="UNGEN OS Application Dock">
      {DOCK.main.map(item)}
      <div className="dock-divider" aria-hidden="true" />
      {DOCK.utilities.map(item)}
      {extras.length > 0 && <div className="dock-divider" aria-hidden="true" />}
      {extras.map(item)}
    </nav>
  )
}

export function MobileDock({ windows }: Props) {
  const { openApp } = useOS()
  return (
    <nav className="fixed bottom-2 left-2 right-2 h-14 z-[70] bg-[#1C1C1E]/65 backdrop-blur-2xl border border-white/20 rounded-2xl px-2 flex items-center gap-2 overflow-x-auto shadow-2xl" aria-label="Mobile Application Dock">
      {[...DOCK.main, ...DOCK.utilities, ...runningExtras(windows)].map(id => (
        <button key={id} type="button" onClick={() => openApp(id)} aria-label={getApp(id).name} className="relative w-10 h-10 shrink-0 flex items-center justify-center">
          <div className="w-9 h-9 drop-shadow"><ApplicationIcon id={id} /></div>
          <RunningDot window={windows.find(w => w.id === id)} />
        </button>
      ))}
    </nav>
  )
}
