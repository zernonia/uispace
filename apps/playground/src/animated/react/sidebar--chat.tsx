/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { Sidebar } from '@registry/react/sidebar'
import { useLog } from '../../components/react/log'
import { appGroups, appSpaces, appUser, chatGroups } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = useState('launch')
  return (
    <div className="demo-scene scene-app" data-slot="sidebar-layout">
      <Sidebar groups={chatGroups} value={page} workspaces={appSpaces} search={'Jump to…'} collapseBelow={480} variant={'plain'} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} onWorkspaceChange={(e) => log(`Moved to ${e.value}`)} onAction={(e) => log(`Chose ${e.value}`)} />
      <div data-slot="sidebar-main" className="app-main"><header className="app-top"><b>{page}</b><span className="app-who"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /></span></header>
      <div className="app-chat">
      <p><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><span><b>Ada</b> The harbour film is cut. Can someone look at the last ten seconds?</span></p>
      <p><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><span><b>Jonas</b> On it. The bells come in a beat early, I think.</span></p>
      <p><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><span><b>Maya</b> Agreed, but the wave at the end is lovely. Leave that.</span></p>
      <p><img src="https://images.unsplash.com/photo-1595211877493-41a4e5f236b3?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><span><b>Kofi</b> I’ll book the ferry for Saturday then.</span></p>
      </div></div>
    </div>
  )
}
