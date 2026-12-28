// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ExpandingCard } from '@registry/angular/expanding-card'
import { useLog } from '../../components/angular/log'
import { dayTrips } from '../items'

@Component({
  selector: 'demo-expanding-card',
  imports: [ExpandingCard],
  template: `
    <us-expanding-card [items]="dayTrips" [label]="'Day trips'" (openChange)="onOpenChange($event)"></us-expanding-card>
  `,
})
export class Example {
  protected readonly dayTrips = dayTrips
  protected readonly log = useLog()
  protected onOpenChange(e: any) {
    this.log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)
  }
}
