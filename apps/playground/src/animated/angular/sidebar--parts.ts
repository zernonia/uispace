// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { SidebarParts } from '@registry/angular/sidebar-parts'
import { useLog } from '../../components/angular/log'
import { appGroups, appSpaces, appUser } from '../items'

@Component({
  selector: 'demo-sidebar--parts',
  imports: [SidebarParts],
  template: `
    <div class="demo-scene scene-app" data-slot="sidebar-layout">
      <us-sidebar-root [value]="page()" [workspaces]="appSpaces" [collapseBelow]="480" (valueChange)="onValueChange($event)" (workspaceChange)="onWorkspaceChange($event)" (action)="onAction($event)">
        <us-sidebar-header>
          <us-sidebar-switcher></us-sidebar-switcher>
          <us-sidebar-trigger></us-sidebar-trigger>
        </us-sidebar-header>
        <us-sidebar-search placeholder="Find anything"></us-sidebar-search>
        <us-sidebar-nav>
          <us-sidebar-group label="Workspace">
            <us-sidebar-item value="Inbox" icon="📬" badge="4">Inbox</us-sidebar-item>
            <us-sidebar-item value="Calendar" icon="📅" hint="Today">Calendar</us-sidebar-item>
            <us-sidebar-sub value="projects" label="Projects" icon="🗂️">
              <us-sidebar-sub-item value="Roadmap">Roadmap</us-sidebar-sub-item>
              <us-sidebar-sub-item value="Launch">Launch</us-sidebar-sub-item>
            </us-sidebar-sub>
          </us-sidebar-group>
          <us-sidebar-group label="Account" [collapsible]="true">
            <us-sidebar-item value="Settings" icon="⚙️">Settings</us-sidebar-item>
          </us-sidebar-group>
          <us-sidebar-empty>No page by that name</us-sidebar-empty>
        </us-sidebar-nav>
        <us-sidebar-footer>
          <div class="sidebar-parts-card"><b>8 days left</b><span>Your trial ends on 6 January.</span><span class="sidebar-parts-meter"><i></i></span></div>
        </us-sidebar-footer>
        <us-sidebar-rail></us-sidebar-rail>
      </us-sidebar-root>
      <div data-slot="sidebar-main" class="app-main"><header class="app-top"><b>{{ page() }}</b><span class="app-who"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /></span></header>
      <div class="app-cards">
      <div><img src="https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Harbour site</b><span>Photos in, copy due Thursday</span></div>
      <div><img src="https://images.unsplash.com/photo-1585208798174-6cedd86e019a?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Lisbon guide</b><span>12 of 18 stops written</span></div>
      <div><img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Kyoto tours</b><span>Waiting for the guide</span></div>
      <div><img src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=360&amp;h=240&amp;q=75" alt="" width="360" height="240" /><b>Surf school</b><span>Bookings open Monday</span></div>
      </div></div>
    </div>
  `,
})
export class Example {
  protected readonly appGroups = appGroups
  protected readonly appSpaces = appSpaces
  protected readonly appUser = appUser
  protected readonly log = useLog()
  protected readonly page = signal('Inbox')
  protected onValueChange(e: any) {
    this.page.set(e.value)
    this.log(`Opened ${e.value}`)
  }
  protected onWorkspaceChange(e: any) {
    this.log(`Moved to ${e.value}`)
  }
  protected onAction(e: any) {
    this.log(`Chose ${e.value}`)
  }
}
