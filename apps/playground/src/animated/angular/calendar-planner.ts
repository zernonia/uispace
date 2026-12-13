// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CalendarPlanner } from '@registry/angular/calendar-planner'
import { useLog } from '../../components/angular/log'
import { plannerDays } from '../items'

@Component({
  selector: 'demo-calendar-planner',
  imports: [CalendarPlanner],
  template: `
    <us-calendar-planner [heading]="'Your week'" [subheading]="'Pick a day to see what is on.'" [days]="plannerDays" [value]="'2026-12-15'" (select)="onSelect($event)"></us-calendar-planner>
  `,
})
export class Example {
  protected readonly plannerDays = plannerDays
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Day: ${e.date}`)
  }
}
