// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OrderSummary } from '@registry/angular/order-summary'
import { useLog } from '../../components/angular/log'
import { cart } from '../items'

@Component({
  selector: 'demo-order-summary--euro',
  imports: [OrderSummary],
  template: `
    <us-order-summary [lines]="cart" [currency]="'EUR'" [freeOver]="200" [shipping]="9" (checkout)="onCheckout($event)"></us-order-summary>
  `,
})
export class Example {
  protected readonly cart = cart
  protected readonly log = useLog()
  protected onCheckout(e: any) {
    this.log(`Checkout: ${e.total}`)
  }
}
