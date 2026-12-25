import { ApplicationIcon } from '../components/ApplicationIcon'
import { FINDER_APPS, getApp } from '../config/apps'
import { useOS } from '../state/os'

export function Finder() {
  const { openApp } = useOS()
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between border-b border-black/10 pb-3">
        <div>
          <div className="text-[11px] font-medium text-neutral-500">Applications · {FINDER_APPS.length} Items</div>
          <h2 className="font-headline text-[30px] leading-none m-0 mt-0.5 text-[#101010]">EXPLORE UNGEN OS</h2>
        </div>
        <span className="text-[11px] bg-[#D5E637] text-[#101010] rounded-full px-2.5 py-0.5 font-semibold">OS 15.2</span>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
        {FINDER_APPS.map(id => (
          <button key={id} type="button" onClick={() => openApp(id)} className="flex items-center gap-2.5 p-2.5 bg-white/90 hover:bg-[#0A84FF]/10 border border-black/10 rounded-xl text-left cursor-pointer transition-colors shadow-sm">
            <div className="w-8 h-8 shrink-0"><ApplicationIcon id={id} /></div>
            <div className="min-w-0">
              <div className="text-[12px] font-semibold text-[#101010] truncate">{getApp(id).name}</div>
              <div className="text-[10px] text-neutral-500 font-mono">/{id}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
