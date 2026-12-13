// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { useLog } from '../../components/angular/log'
import { sidebarGroups } from '../items'

@Component({
  selector: 'demo-sidebar--settings',
  imports: [Sidebar],
  template: `
    <us-sidebar [groups]="sidebarGroups" [value]="'settings'" (valueChange)="onValueChange($event)"></us-sidebar>
  `,
})
export class Example {
  protected readonly sidebarGroups = sidebarGroups
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Opened ${e.value}`)
  }
}
