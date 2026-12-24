/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { SidebarHeader, SidebarTrigger, SidebarNav, SidebarGroup, SidebarItem, SidebarSub, SidebarSubItem, SidebarRoot } from '@registry/react/sidebar-parts'
import { useLog } from '../../components/react/log'
import { sidebarGroups } from '../items'

export function Example() {
  const log = useLog()
  return (
    <SidebarRoot value={'inbox'} onValueChange={(e) => log(`Opened ${e.value}`)}>
      <SidebarHeader>
        <span className="sidebar-parts-brand">
          Acme
        </span>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarNav>
        <SidebarGroup label="Workspace">
          <SidebarItem value="inbox" icon="📬" badge="4">Inbox</SidebarItem>
          <SidebarItem value="calendar" icon="📅">Calendar</SidebarItem>
          <SidebarSub value="projects" label="Projects" icon="🗂️">
            <SidebarSubItem value="roadmap">Roadmap</SidebarSubItem>
            <SidebarSubItem value="launch">Launch</SidebarSubItem>
          </SidebarSub>
        </SidebarGroup>
        <SidebarGroup label="Account">
          <SidebarItem value="settings" icon="⚙️">Settings</SidebarItem>
        </SidebarGroup>
      </SidebarNav>
    </SidebarRoot>
  )
}
