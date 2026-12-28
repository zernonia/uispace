// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { useLog } from '../../components/angular/log'
import { appGroups, appSpaces, appUser, deepGroups } from '../items'

@Component({
  selector: 'demo-sidebar--drill',
  imports: [Sidebar],
  template: `
    <div class="demo-scene scene-app" data-slot="sidebar-layout">
      <us-sidebar [groups]="deepGroups" [value]="page()" [collapseBelow]="480" [submenu]="'drill'" [brand]="'Settings'" [collapse]="'none'" (valueChange)="onValueChange($event)" (workspaceChange)="onWorkspaceChange($event)" (action)="onAction($event)"></us-sidebar>
      <div data-slot="sidebar-main" class="app-main"><header class="app-top"><b>{{ page() }}</b></header>
      <div class="app-rows">
      <p><b>Show my name</b><span>To everyone in the workspace</span><i data-on=""></i></p>
      <p><b>Weekly summary</b><span>Every Monday, at nine</span><i data-on=""></i></p>
      <p><b>Quiet hours</b><span>From 22:00 to 07:00</span><i></i></p>
      </div></div>
    </div>
  `,
})
export class Example {
  protected readonly appGroups = appGroups
  protected readonly appSpaces = appSpaces
  protected readonly appUser = appUser
  protected readonly deepGroups = deepGroups
  protected readonly page = signal('Plan and billing')
  protected readonly log = useLog()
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
