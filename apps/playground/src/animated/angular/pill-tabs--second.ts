// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { PillTabs } from '@registry/angular/pill-tabs'
import { useLog } from '../../components/angular/log'
import { tabs } from '../items'

@Component({
  selector: 'demo-pill-tabs--second',
  imports: [PillTabs],
  template: `
    <us-pill-tabs [items]="tabs" [value]="'settings'" (change)="onChange($event)"></us-pill-tabs>
  `,
})
export class Example {
  protected readonly tabs = tabs
  protected readonly log = useLog()
  protected onChange(e: any) {
    this.log(`Showing ${e.item.label}`)
  }
}
