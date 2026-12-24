// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { SidebarParts } from '@registry/angular/sidebar-parts'
import { useLog } from '../../components/angular/log'
import { sidebarGroups } from '../items'

@Component({
  selector: 'demo-sidebar--parts',
  imports: [SidebarParts],
  template: `
    <us-sidebar-root [value]="'inbox'" (valueChange)="onValueChange($event)">
      <us-sidebar-header>
        <span class="sidebar-parts-brand">
          Acme
        </span>
        <us-sidebar-trigger></us-sidebar-trigger>
      </us-sidebar-header>
      <us-sidebar-nav>
        <us-sidebar-group label="Workspace">
          <us-sidebar-item value="inbox" icon="📬" badge="4">Inbox</us-sidebar-item>
          <us-sidebar-item value="calendar" icon="📅">Calendar</us-sidebar-item>
          <us-sidebar-sub value="projects" label="Projects" icon="🗂️">
            <us-sidebar-sub-item value="roadmap">Roadmap</us-sidebar-sub-item>
            <us-sidebar-sub-item value="launch">Launch</us-sidebar-sub-item>
          </us-sidebar-sub>
        </us-sidebar-group>
        <us-sidebar-group label="Account">
          <us-sidebar-item value="settings" icon="⚙️">Settings</us-sidebar-item>
        </us-sidebar-group>
      </us-sidebar-nav>
    </us-sidebar-root>
  `,
})
export class Example {
  protected readonly sidebarGroups = sidebarGroups
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Opened ${e.value}`)
  }
}
