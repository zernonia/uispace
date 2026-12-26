// Generated from registry/orders-table/orders-table.spec.mjs: edit the spec, then run `pnpm generate`.
// Orders: a sortable table narrowed by a status filter and a search, with counts per status.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createOrdersTable, type OrderRow } from '@uispace/core/blocks/orders-table'
import { ExpandingSearch } from './expanding-search'
import { NativeSelect } from './native-select'
import { DataTable } from './data-table'

export interface OrdersTableProps {
  heading?: string
  subheading?: string
  orders: OrderRow[]
  currency?: string

  /** Added to the root element's classes. */
  class?: string
}

export function OrdersTable(props: OrdersTableProps) {
  const controller = createOrdersTable({
    heading: props.heading,
    subheading: props.subheading,
    orders: props.orders,
    currency: props.currency,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.orders, (value) => controller.setOrders(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'orders-table', controller: controller, agent: {'actions':{'status':'Show one status: pass it as on the filter.','search':'Filter the orders: pass the search text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="orders-table" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="orders-table-bar">
        <ul>
          <For each={state().counts} keyed={(c: any) => c.id}>
            {(c$: () => any) => (
              <li>
                <button type="button" aria-pressed={c$().on ? 'true' : 'false'} onClick={() => controller.status(c$().id)}>{c$().label}<b>{c$().n}</b></button>
              </li>
            )}
          </For>
        </ul>
        <div>
          <ExpandingSearch onQuery={($event) => controller.search($event.query)} />
          <NativeSelect options={state().options} value={state().status} onValueChange={($event) => controller.status($event.value)} />
        </div>
      </div>
      <DataTable columns={state().columns} rows={state().rows} />
      <p data-slot="block-note" aria-live="polite">{state().shown}</p>
    </section>
  )
}
