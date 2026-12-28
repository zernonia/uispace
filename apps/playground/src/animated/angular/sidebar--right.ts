// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { useLog } from '../../components/angular/log'
import { appGroups, appSpaces, appUser, outlineGroups } from '../items'

@Component({
  selector: 'demo-sidebar--right',
  imports: [Sidebar],
  template: `
    <div class="demo-scene scene-app" data-slot="sidebar-layout">
      <us-sidebar [groups]="outlineGroups" [value]="page()" [resizable]="true" [collapseBelow]="480" [phone]="'drawer'" [side]="'right'" [brand]="'Outline'" [collapse]="'hidden'" [width]="210" (valueChange)="onValueChange($event)" (workspaceChange)="onWorkspaceChange($event)" (action)="onAction($event)"></us-sidebar>
      <div data-slot="sidebar-main" class="app-main"><header class="app-top"><b>{{ page() }}</b><button data-slot="sidebar-open" type="button" data-for="right"></button></header>
      <div class="app-text"><img src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=720&amp;h=260&amp;q=75" alt="" width="720" height="260" /><p>The road ends at the water, and the ferry leaves on the hour until six. Bring a coat even in July: the wind comes straight down the fjord.</p><p>Of the three walks, take the middle one first. It is the shortest, and the only one with a café at the top.</p></div></div>
    </div>
  `,
})
export class Example {
  protected readonly appGroups = appGroups
  protected readonly appSpaces = appSpaces
  protected readonly appUser = appUser
  protected readonly outlineGroups = outlineGroups
  protected readonly page = signal('Getting there')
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
