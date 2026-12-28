/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Sidebar } from '@registry/react/sidebar'
import { useLog } from '../../components/react/log'
import { appGroups, appSpaces, appUser, deepGroups } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = useState('Plan and billing')
  return (
    <div className="demo-scene scene-app" data-slot="sidebar-layout">
      <Sidebar groups={deepGroups} value={page} collapseBelow={480} submenu={'drill'} brand={'Settings'} collapse={'none'} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} onWorkspaceChange={(e) => log(`Moved to ${e.value}`)} onAction={(e) => log(`Chose ${e.value}`)} />
      <div data-slot="sidebar-main" className="app-main"><header className="app-top"><b>{page}</b></header>
      <div className="app-rows">
      <p><b>Show my name</b><span>To everyone in the workspace</span><i data-on=""></i></p>
      <p><b>Weekly summary</b><span>Every Monday, at nine</span><i data-on=""></i></p>
      <p><b>Quiet hours</b><span>From 22:00 to 07:00</span><i></i></p>
      </div></div>
    </div>
  )
}
