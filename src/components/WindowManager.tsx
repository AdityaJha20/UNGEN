import type { Dispatch } from 'react'
import type { AppId } from '../config/apps'
import type { OSWindow, WindowAction } from '../state/windows'
import { ApplicationWindow } from './ApplicationWindow'

type Props = { windows: OSWindow[]; activeId?: AppId; mobile: boolean; dispatch: Dispatch<WindowAction> }

export function WindowManager({ windows, activeId, mobile, dispatch }: Props) {
  // Own stacking context: however often windows are raised, they stay below the menu bar and dock.
  return (
    <div className="relative z-50">
      {windows.map(w => <ApplicationWindow key={w.id} window={w} active={w.id === activeId} mobile={mobile} dispatch={dispatch} />)}
    </div>
  )
}
