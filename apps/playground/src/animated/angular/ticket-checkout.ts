// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { TicketCheckout } from '@registry/angular/ticket-checkout'
import { useLog } from '../../components/angular/log'

@Component({
  selector: 'demo-ticket-checkout',
  imports: [TicketCheckout],
  template: `
    <uv-ticket-checkout [heading]="'Get your ticket'" [subheading]="'Your card fills in as you type.'" [event]="'Motion Meetup Lisbon'" [date]="'Fri 23 Jan · 19:00'" [venue]="'LX Factory, Lisbon'" [price]="24" [currency]="'EUR'" [seat]="'GA · Row 4'" (pay)="onPay($event)"></uv-ticket-checkout>
  `,
})
export class Example {
  protected readonly log = useLog()
  protected onPay(e: any) {
    this.log(`Paid ${e.total} as ${e.name}`)
  }
}
