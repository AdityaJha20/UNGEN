import { useEffect, useState } from 'react'
import { EXPLORE_MENU, MENU_BAR } from '../config/apps'
import { useOS } from '../state/os'

const formatClock = (now: Date) => {
  const part = (options: Intl.DateTimeFormatOptions) => now.toLocaleString('en-US', options)
  return `${part({ weekday: 'short' })} ${part({ month: 'short', day: 'numeric' })} · ${part({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })}`
}

export function useClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return formatClock(now)
}

function Clock() {
  return <span>{useClock()}</span>
}

type Props = { activeLabel: string; exploreOpen: boolean; onToggleExplore: () => void; onToggleTaglines: () => void; onSearch: () => void }

const EXPLORE_ITEM = 'w-full text-left px-2.5 py-1.5 text-[11.5px] rounded-md bg-transparent border-0 hover:bg-[#0A84FF] hover:text-white cursor-pointer'

export function MenuBar({ activeLabel, exploreOpen, onToggleExplore, onToggleTaglines, onSearch }: Props) {
  const { openApp } = useOS()
  const toggleExplore = (e: React.MouseEvent) => {
    e.stopPropagation()
    onToggleExplore()
  }
  return (
    <header className="os-menubar">
      <div className="flex items-center gap-[0.48em] min-w-0 whitespace-nowrap">
        <button type="button" onClick={toggleExplore} className="shrink-0 flex items-center bg-transparent border-0 cursor-pointer px-[0.48em] py-0.5 rounded hover:bg-white/15" aria-label="UNGEN System Menu" aria-expanded={exploreOpen}>
          <span role="img" aria-label="UNGEN" className="ungen-logo h-7" />
        </button>
        <span className="font-semibold text-white px-[0.48em] truncate">{activeLabel}</span>
        {MENU_BAR.map(([id, label]) => (
          <button key={id} type="button" onClick={() => openApp(id)} className="menu-btn">{label}</button>
        ))}
        <div className="relative">
          <button type="button" onClick={toggleExplore} className="menu-btn" aria-expanded={exploreOpen}>Explore ▾</button>
          {exploreOpen && (
            <div className="absolute left-0 top-9 w-56 whitespace-normal bg-[#222226]/95 backdrop-blur-xl border border-white/20 rounded-xl p-1.5 shadow-2xl space-y-0.5">
              <button type="button" onClick={onToggleTaglines} className={`${EXPLORE_ITEM} text-[#D5E637]`}>Toggle All Sticker Labels</button>
              <div className="h-px bg-white/10 my-1" />
              {EXPLORE_MENU.map(([id, label]) => (
                <button key={id} type="button" onClick={() => openApp(id)} className={`${EXPLORE_ITEM} text-white`}>{label}</button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-[0.64em] shrink-0 whitespace-nowrap">
        <button type="button" onClick={onSearch} className="menu-btn flex items-center gap-[0.5em]" aria-label="Spotlight Search">
          <svg className="w-[1.17em] h-[1.17em]" viewBox="0 0 20 20" fill="none"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.8" /><path d="M13 13L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <span className="text-[0.92em] text-white/75">⌘K</span>
        </button>
        <button type="button" onClick={() => openApp('login')} className="menu-btn">Login</button>
        <button type="button" onClick={() => openApp('contact')} className="bg-[#0A84FF] hover:bg-[#0655FF] text-white border-0 px-[0.91em] py-[0.18em] rounded-md text-[0.88em] font-medium cursor-pointer transition-colors">Contact</button>
        <span className="flex items-center gap-[0.52em] text-[0.92em] text-white/90 pl-[0.35em]"><span className="w-[0.52em] h-[0.52em] rounded-full bg-[#28C840] inline-block" /><Clock /></span>
      </div>
    </header>
  )
}
