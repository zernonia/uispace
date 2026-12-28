// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ExpandingCard } from '@registry/angular/expanding-card'
import { useLog } from '../../components/angular/log'
import { dayTrips, mapTrips } from '../items'

@Component({
  selector: 'demo-expanding-card--detail',
  imports: [ExpandingCard],
  template: `
    <us-expanding-card [items]="mapTrips" [label]="'Day trips'" (openChange)="onOpenChange($event)"><ng-template #detail let-item><p>{{ item.text }}</p><p>Leaves from Halden at 7:40, back by six. Bring a jumper.</p><button type="button" data-slot="button" data-variant="solid">Save a seat</button></ng-template></us-expanding-card>
  `,
})
export class Example {
  protected readonly dayTrips = dayTrips
  protected readonly mapTrips = mapTrips
  protected readonly log = useLog()
  protected onOpenChange(e: any) {
    this.log(`${e.open ? "Opened" : "Closed"} ${e.item.title}`)
  }
}
