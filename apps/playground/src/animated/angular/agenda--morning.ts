// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { Agenda } from '@registry/angular/agenda'
import { useLog } from '../../components/angular/log'
import { agendaEvents } from '../items'

@Component({
  selector: 'demo-agenda--morning',
  imports: [Agenda],
  template: `
    <uv-agenda [events]="agendaEvents" [day]="'Thursday, 12 March'" [from]="8" [to]="13" [now]="'10:40'" (select)="onSelect($event)"></uv-agenda>
  `,
})
export class Example {
  protected readonly agendaEvents = agendaEvents
  protected readonly log = useLog()
  protected onSelect(e: any) {
    this.log(`Selected ${e.id}`)
  }
}
