/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { SidebarHeader, SidebarSwitcher, SidebarTrigger, SidebarSearch, SidebarNav, SidebarGroup, SidebarItem, SidebarSub, SidebarSubItem, SidebarEmpty, SidebarFooter, SidebarRail, SidebarRoot } from '@registry/react/sidebar-parts'
import { useLog } from '../../components/react/log'
import { appGroups, appSpaces, appUser } from '../items'

export function Example() {
  const log = useLog()
  const [page, setPage] = useState('Inbox')
  return (
    <div className="demo-scene scene-app" data-slot="sidebar-layout">
      <SidebarRoot value={page} workspaces={appSpaces} collapseBelow={480} onValueChange={(e) => { setPage(e.value); log(`Opened ${e.value}`) }} onWorkspaceChange={(e) => log(`Moved to ${e.value}`)} onAction={(e) => log(`Chose ${e.value}`)}>
        <SidebarHeader>
          <SidebarSwitcher />
          <SidebarTrigger />
        </SidebarHeader>
        <SidebarSearch placeholder="Find anything" />
        <SidebarNav>
          <SidebarGroup label="Workspace">
            <SidebarItem value="Inbox" icon="📬" badge="4">Inbox</SidebarItem>
            <SidebarItem value="Calendar" icon="📅" hint="Today">Calendar</SidebarItem>
            <SidebarSub value="projects" label="Projects" icon="🗂️">
              <SidebarSubItem value="Roadmap">Roadmap</SidebarSubItem>
              <SidebarSubItem value="Launch">Launch</SidebarSubItem>
            </SidebarSub>
          </SidebarGroup>
          <SidebarGroup label="Account" collapsible>
            <SidebarItem value="Settings" icon="⚙️">Settings</SidebarItem>
          </SidebarGroup>
          <SidebarEmpty>No page by that name</SidebarEmpty>
        </SidebarNav>
        <SidebarFooter>
          <div className="sidebar-parts-card"><b>8 days left</b><span>Your trial ends on 6 January.</span><span className="sidebar-parts-meter"><i></i></span></div>
        </SidebarFooter>
        <SidebarRail />
      </SidebarRoot>
      <div data-slot="sidebar-main" className="app-main"><header className="app-top"><b>{page}</b><span className="app-who"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /></span></header>
      <div className="app-cards">
      <div><img src="https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Harbour site</b><span>Photos in, copy due Thursday</span></div>
      <div><img src="https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Lisbon guide</b><span>12 of 18 stops written</span></div>
      <div><img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Kyoto tours</b><span>Waiting for the guide</span></div>
      <div><img src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Surf school</b><span>Bookings open Monday</span></div>
      </div></div>
    </div>
  )
}
