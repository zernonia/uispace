// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Sidebar } from '@registry/angular/sidebar'
import { useLog } from '../../components/angular/log'
import { sidebarGroups } from '../items'

@Component({
  selector: 'demo-sidebar--collapsed',
  imports: [Sidebar],
  template: `
    <uv-sidebar [groups]="sidebarGroups" [value]="'inbox'" [collapsed]="true" (valueChange)="onValueChange($event)"></uv-sidebar>
  `,
})
export class Example {
  protected readonly sidebarGroups = sidebarGroups
  protected readonly log = useLog()
  protected onValueChange(e: any) {
    this.log(`Opened ${e.value}`)
  }
}
