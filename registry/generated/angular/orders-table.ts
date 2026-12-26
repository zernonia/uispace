// Generated from registry/orders-table/orders-table.spec.mjs: edit the spec, then run `pnpm generate`.
// Orders: a sortable table narrowed by a status filter and a search, with counts per status.

import { afterNextRender, Component, DestroyRef, ElementRef, effect, inject, input, signal } from '@angular/core'
import { createOrdersTable, type OrderRow } from '@uispace/core/blocks/orders-table'
import { ExpandingSearch } from './expanding-search'
import { NativeSelect } from './native-select'
import { DataTable } from './data-table'

@Component({
  selector: 'us-orders-table',
  imports: [ExpandingSearch, NativeSelect, DataTable],
  host: { style: 'display: contents' },
  template: `
    <section data-slot="orders-table" data-block data-us [attr.data-visible]="state().visible ? '' : undefined" [attr.class]="hostClass()">
      @if (state().heading) {
        <header data-slot="block-head">
          <h2>{{ state().heading }}</h2>
          <p>{{ state().subheading }}</p>
        </header>
      }
      <div data-slot="orders-table-bar">
        <ul>
          @for (c of state().counts; track c.id) {
            <li>
              <button type="button" [attr.aria-pressed]="c.on ? 'true' : 'false'" (click)="controller.status(c.id)">{{ c.label }}<b>{{ c.n }}</b></button>
            </li>
          }
        </ul>
        <div>
          <us-expanding-search (query)="controller.search($event.query)"></us-expanding-search>
          <us-native-select [options]="state().options" [value]="state().status" (valueChange)="controller.status($event.value)"></us-native-select>
        </div>
      </div>
      <us-data-table [columns]="state().columns" [rows]="state().rows"></us-data-table>
      <p data-slot="block-note" aria-live="polite">{{ state().shown }}</p>
    </section>
  `,
})
export class OrdersTable {
  readonly heading = input<string>()
  readonly subheading = input<string>()
  readonly orders = input.required<OrderRow[]>()
  readonly currency = input<string>()

  /** The class on <us-orders-table>, added to the root element's (the host lays out as display: contents). */
  readonly hostClass = input<string | undefined>(undefined, { alias: 'class' })

  protected readonly controller = createOrdersTable({
    heading: undefined,
    subheading: undefined,
    orders: [] as OrderRow[],
    currency: undefined,
  })
  protected readonly state = signal(this.controller.getState())

  constructor() {
    const unsubscribe = this.controller.subscribe(() => this.state.set(this.controller.getState()))
    const host: HTMLElement = inject(ElementRef).nativeElement
    effect(() => this.controller.setHeading(this.heading()))
    effect(() => this.controller.setSubheading(this.subheading()))
    effect(() => this.controller.setOrders(this.orders()))
    effect(() => this.controller.setCurrency(this.currency()))
    afterNextRender(() => {
      const el = host.querySelector<HTMLElement>('[data-slot="orders-table"]')!
      Reflect.set(el, Symbol.for('uispace'), { name: 'orders-table', controller: this.controller, agent: {'actions':{'status':'Show one status: pass it as on the filter.','search':'Filter the orders: pass the search text.'}} })
      this.controller.mount(el)
    })
    inject(DestroyRef).onDestroy(() => {
      unsubscribe()
      this.controller.destroy()
    })
  }
}
