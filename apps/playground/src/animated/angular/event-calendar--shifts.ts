// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { EventCalendar } from '@registry/angular/event-calendar'
import { useLog } from '../../components/angular/log'
import { studioWeek, shiftDay } from '../items'

@Component({
  selector: 'demo-event-calendar--shifts',
  imports: [EventCalendar],
  template: `
    <us-event-calendar [items]="items()" [period]="span()" [date]="'2027-03-10'" [now]="'2027-03-10T09:40'" [from]="5" [to]="15" [step]="30" (itemsChange)="onItemsChange($event)" (periodChange)="onPeriodChange($event)"></us-event-calendar>
  `,
})
export class Example {
  protected readonly studioWeek = studioWeek
  protected readonly shiftDay = shiftDay
  protected readonly items = signal(shiftDay)
  protected readonly span = signal('day')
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
