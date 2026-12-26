// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { EventCalendar } from '@registry/angular/event-calendar'
import { useLog } from '../../components/angular/log'
import { studioWeek } from '../items'

@Component({
  selector: 'demo-event-calendar--month',
  imports: [EventCalendar],
  template: `
    <us-event-calendar [items]="items()" [period]="span()" [date]="'2027-03-10'" [now]="'2027-03-10T11:20'" [from]="7" [to]="21" (itemsChange)="onItemsChange($event)" (periodChange)="onPeriodChange($event)"></us-event-calendar>
  `,
})
export class Example {
  protected readonly studioWeek = studioWeek
  protected readonly items = signal(studioWeek)
  protected readonly span = signal('month')
  protected readonly log = useLog()
  protected onItemsChange(e: any) {
    this.items.set(e.items)
    this.log(`${e.change}: ${e.item.title || "a new event"}, ${e.item.start.replace("T", " ")}`)
  }
  protected onPeriodChange(e: any) {
    this.span.set(e.period)
    this.log(`Showing the ${e.period}`)
  }
}
