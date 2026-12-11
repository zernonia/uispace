// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { EventTicket } from '@registry/angular/event-ticket'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-event-ticket--green',
  imports: [EventTicket],
  template: `
    <uv-event-ticket [event]="'Motion Summit 2026'" [date]="'Sat 14 Nov · 18:30'" [venue]="'LX Factory, Lisbon'" [seat]="'Row F · 12'" [holder]="'Ada Lovelace'" [code]="'MS26-F12-8841'" [hue]="160" (tear)="onTear($event)"></uv-event-ticket>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onTear(e: any) {
    this.log(`Tore ${e.code}`)
  }
}
