// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { EventTicket } from '@registry/angular/event-ticket'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-event-ticket--concert',
  imports: [EventTicket],
  template: `
    <uv-event-ticket [event]="'Night Bloom · Live'" [date]="'Fri 4 Dec · 21:00'" [venue]="'Coliseu, Porto'" [seat]="'Floor · GA'" [holder]="'Kofi Mensah'" [code]="'NB-GA-2231'" [hue]="25" (tear)="onTear($event)"></uv-event-ticket>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onTear(e: any) {
    this.log(`Tore ${e.code}`)
  }
}
