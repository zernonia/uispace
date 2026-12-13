// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DashboardOrders } from '@registry/angular/dashboard-orders'
import { useLog } from '../../components/angular/log'
import { orders } from '../items'

@Component({
  selector: 'demo-dashboard-orders',
  imports: [DashboardOrders],
  template: `
    <us-dashboard-orders [orders]="orders" (refund)="onRefund($event)"></us-dashboard-orders>
  `,
})
export class Example {
  protected readonly orders = orders
  protected readonly log = useLog()
  protected onRefund(e: any) {
    this.log(`Refunded #${e.id}`)
  }
}
