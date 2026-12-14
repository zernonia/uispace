// Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
// Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, output, signal } from '@angular/core'
import { NgTemplateOutlet } from '@angular/common'
import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'

@Component({
  selector: 'us-dashboard-orders',
  imports: [NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="dashboard-orders" data-block [attr.data-visible]="state().visible ? '' : undefined">
      <div data-slot="dashboard-orders-card">
        <header data-slot="dashboard-orders-head">
          <h2>{{ state().heading }}</h2>
          <div data-slot="dashboard-orders-tabs" role="tablist" aria-label="Status">
            @for (t of state().tabs; track t.id) {
              <button type="button" role="tab" [attr.aria-selected]="t.on ? 'true' : 'false'" (click)="controller.status(t.id)">{{ t.label }}<small>{{ t.n }}</small></button>
            }
          </div>
        </header>
        <div data-slot="dashboard-orders-table" role="table" aria-label="Orders">
          <div data-slot="dashboard-orders-row" data-head role="row">
            <span role="columnheader">Order</span>
            <span role="columnheader">Customer</span>
            <span role="columnheader">Status</span>
            <span role="columnheader" [attr.aria-sort]="state().sortDate">
              <button type="button" data-slot="dashboard-orders-sort" (click)="controller.sort('date')">Date</button>
            </span>
            <span role="columnheader" [attr.aria-sort]="state().sortTotal">
              <button type="button" data-slot="dashboard-orders-sort" (click)="controller.sort('total')">Total</button>
            </span>
          </div>
          @for (o of state().rows; track o.id) {
            <div data-slot="dashboard-orders-group" role="rowgroup" [attr.data-open]="o.open ? '' : undefined" [style.--i]="o.i">
              <div data-slot="dashboard-orders-row" role="row">
                <span role="cell">
                  <button type="button" data-slot="dashboard-orders-id" [attr.aria-expanded]="o.open ? 'true' : 'false'" (click)="controller.toggle(o.id)">#{{ o.id }}</button>
                </span>
                <span role="cell" data-slot="dashboard-orders-who">
                  <i aria-hidden="true">{{ o.initials }}</i>
                  <span><b>{{ o.customer }}</b><small>{{ o.email }}</small></span>
                </span>
                <span role="cell">
                  <span data-slot="dashboard-orders-status" [attr.data-status]="o.status">{{ o.word }}</span>
                </span>
                <span role="cell" data-slot="dashboard-orders-date">{{ o.date }}</span>
                <span role="cell" data-slot="dashboard-orders-total">{{ o.money }}</span>
              </div>
              @if (o.open) {
                <div data-slot="dashboard-orders-detail" role="row">
                  <div role="cell">
                    <small>{{ o.count }}</small>
                    <ul>
                      @for (it of o.list; track it.id) {
                        <li>{{ it.t }}</li>
                      }
                    </ul>
                    @if (o.canRefund) {
                      <button type="button" data-slot="button" data-variant="outline" data-size="sm" (click)="controller.refund(o.id)">Refund</button>
                    }
                  </div>
                </div>
              }
            </div>
          }
          @if (state().empty) {
            <p data-slot="dashboard-orders-empty">No orders with this status.</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class DashboardOrders {
  readonly heading = input<string>()
  readonly orders = input.required<Order[]>()
  readonly currency = input<string>()
  readonly refund = output<{ id: string }>()

  protected readonly controller = createDashboardOrders({
    heading: undefined,
    orders: [] as Order[],
    currency: undefined,
    onRefund: (event) => this.refund.emit(event),
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setOrders(this.orders()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="dashboard-orders"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'dashboard-orders', controller: this.controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
