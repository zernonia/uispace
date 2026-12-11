// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Agenda } from '@registry/angular/agenda'
import { useLog } from '../../components/angular/log'
import { agendaEvents, agendaFriday } from '../items'

@Component({
  selector: 'demo-agenda--other-day',
  imports: [Agenda],
  template: `
    <uv-agenda [events]="agendaFriday" [day]="'Friday, 13 March'" [from]="8" [to]="17" (select)="onSelect($event)"></uv-agenda>
  `,
})
export class Example {
  protected readonly agendaEvents = agendaEvents
  protected readonly agendaFriday = agendaFriday
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Selected ${e.id}`)
  }
}
