// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { OrdersTable } from '@registry/angular/orders-table'
import { orderRows } from '../items'

@Component({
  selector: 'demo-orders-table',
  imports: [OrdersTable],
  template: `
    <uv-orders-table [heading]="'Orders'" [subheading]="'Search, filter, sort.'" [orders]="orderRows"></uv-orders-table>
  `,
})
export class Example {
  protected readonly orderRows = orderRows
}
