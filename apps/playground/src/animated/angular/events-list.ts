// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { EventsList } from '@registry/angular/events-list'
import { useLog } from '../../components/angular/log'
import { upcomingEvents } from '../items'

@Component({
  selector: 'demo-events-list',
  imports: [EventsList],
  template: `
    <us-events-list [heading]="'Come and say hello'" [subheading]="'Workshops, office hours and meetups, online and in a city near you.'" [events]="upcomingEvents" (rsvp)="onRsvp($event)"></us-events-list>
  `,
})
export class Example {
  protected readonly upcomingEvents = upcomingEvents
  protected readonly log = useLog()
  protected onRsvp(e: any) {
    this.log(`${e.going ? "Going to" : "Not going to"} ${e.id}`)
  }
}
