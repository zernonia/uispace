// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { useLog } from '../../components/angular/log'
import { appGroups, appSpaces, appUser, libraryGroups } from '../items'

@Component({
  selector: 'demo-sidebar--inset',
  imports: [Sidebar],
  template: `
    <div class="demo-scene scene-app" data-slot="sidebar-layout">
      <us-sidebar [groups]="libraryGroups" [value]="page()" [user]="appUser" [collapseBelow]="480" [phone]="'drawer'" [variant]="'inset'" [brand]="'Shoebox'" (valueChange)="onValueChange($event)" (workspaceChange)="onWorkspaceChange($event)" (action)="onAction($event)"></us-sidebar>
      <div data-slot="sidebar-main" class="app-main"><header class="app-top"><button data-slot="sidebar-open" type="button"></button><b>{{ page() }}</b><span class="app-who"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /><img src="https://images.unsplash.com/photo-1627161683077-e34782c24d81?auto=format&amp;fit=crop&amp;w=64&amp;h=64&amp;q=75&amp;crop=faces" alt="" width="32" height="32" /></span></header>
      <div class="app-photos"><img src="https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1533420896084-06d2bce5365f?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1508592931388-95bc7b61033d?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1604038706886-0befcbbb273c?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /><img src="https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&amp;fit=crop&amp;w=300&amp;h=220&amp;q=75" alt="" width="300" height="220" /></div></div>
    </div>
  `,
})
export class Example {
  protected readonly appGroups = appGroups
  protected readonly appSpaces = appSpaces
  protected readonly appUser = appUser
  protected readonly libraryGroups = libraryGroups
  protected readonly page = signal('Favourites')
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
