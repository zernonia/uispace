// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CheckoutSummary } from '@registry/angular/checkout-summary'
import { useLog } from '../../components/angular/log'
import { checkoutLines, deliveries } from '../items'

@Component({
  selector: 'demo-checkout-summary',
  imports: [CheckoutSummary],
  template: `
    <us-checkout-summary [lines]="checkoutLines" [deliveries]="deliveries" (place)="onPlace($event)"></us-checkout-summary>
  `,
})
export class Example {
  protected readonly checkoutLines = checkoutLines
  protected readonly deliveries = deliveries
  protected readonly log = useLog()
  protected onPlace(e: any) {
    this.log(`Placed $${e.total} (${e.delivery})`)
  }
}
