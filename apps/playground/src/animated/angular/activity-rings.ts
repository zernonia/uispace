// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ActivityRings } from '@registry/angular/activity-rings'
import { useLog } from '../../components/angular/log'
import { ringDays } from '../items'

@Component({
  selector: 'demo-activity-rings',
  imports: [ActivityRings],
  template: `
    <uv-activity-rings [heading]="'Close your rings'" [subheading]="'Move, exercise, stand.'" [days]="ringDays" (dayChange)="onDayChange($event)"></uv-activity-rings>
  `,
})
export class Example {
  protected readonly ringDays = ringDays
  protected readonly log = useLog()
  protected onDayChange(e: any) {
    this.log(`Day ${e.id}`)
  }
}
