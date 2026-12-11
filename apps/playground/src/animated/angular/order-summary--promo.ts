// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OrderSummary } from '@registry/angular/order-summary'
import { useLog } from '../../components/angular/log'
import { cart } from '../items'

@Component({
  selector: 'demo-order-summary--promo',
  imports: [OrderSummary],
  template: `
    <uv-order-summary [lines]="cart" [codes]="{ SPRING: 0.1 }" (checkout)="onCheckout($event)"></uv-order-summary>
  `,
})
export class Example {
  protected readonly cart = cart
  protected readonly log = useLog()
  protected onCheckout(e: any) {
    this.log(`Checkout: ${e.total}`)
  }
}
