// Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
// Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'

import { Tabs, TabsIndicator, TabsList, TabsTab } from '@ui-sdk/solid/tabs'

export interface DashboardOrdersProps {
  heading?: string
  orders: Order[]
  currency?: string
  onRefund?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function DashboardOrders(props: DashboardOrdersProps) {
  const controller = createDashboardOrders({
    heading: props.heading,
    orders: props.orders,
    currency: props.currency,
    onRefund: (event) => props.onRefund?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.orders, (value) => controller.setOrders(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dashboard-orders', controller: controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="dashboard-orders" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="dashboard-orders-card">
        <header data-slot="dashboard-orders-head">
          <h2>{state().heading}</h2>
          <Tabs data-part="dashboard-orders-root" value={state().statusPick} onValueChange={($value: any) => controller.status($value)}>
            <TabsList data-part="dashboard-orders-tabs" aria-label="Status">
              <TabsIndicator></TabsIndicator>
              <For each={state().tabs} keyed={(t: any) => t.id}>
                {(t$: () => any) => (
                  <TabsTab value={t$().id}>{t$().label}<small>{t$().n}</small></TabsTab>
                )}
              </For>
            </TabsList>
          </Tabs>
        </header>
        <div data-slot="dashboard-orders-table" role="table" aria-label="Orders">
          <div data-slot="dashboard-orders-row" data-head="" role="row">
            <span role="columnheader">Order</span>
            <span role="columnheader">Customer</span>
            <span role="columnheader">Status</span>
            <span role="columnheader" aria-sort={state().sortDate}>
              <button type="button" data-slot="dashboard-orders-sort" onClick={() => controller.sort('date')}>Date</button>
            </span>
            <span role="columnheader" aria-sort={state().sortTotal}>
              <button type="button" data-slot="dashboard-orders-sort" onClick={() => controller.sort('total')}>Total</button>
            </span>
          </div>
          <For each={state().rows} keyed={(o: any) => o.id}>
            {(o$: () => any) => (
              <div data-slot="dashboard-orders-group" role="rowgroup" data-open={o$().open ? '' : undefined} style={{ '--i': o$().i }}>
                <div data-slot="dashboard-orders-row" role="row">
                  <span role="cell">
                    <button type="button" data-slot="dashboard-orders-id" aria-expanded={o$().open ? 'true' : 'false'} onClick={() => controller.toggle(o$().id)}>#{o$().id}</button>
                  </span>
                  <span role="cell" data-slot="dashboard-orders-who">
                    <i aria-hidden="true">{o$().initials}</i>
                    <span><b>{o$().customer}</b><small>{o$().email}</small></span>
                  </span>
                  <span role="cell">
                    <span data-slot="dashboard-orders-status" data-status={o$().status}>{o$().word}</span>
                  </span>
                  <span role="cell" data-slot="dashboard-orders-date">{o$().date}</span>
                  <span role="cell" data-slot="dashboard-orders-total">{o$().money}</span>
                </div>
                <Show when={o$().open}>
                  <div data-slot="dashboard-orders-detail" role="row">
                    <div role="cell">
                      <small>{o$().count}</small>
                      <ul>
                        <For each={o$().list} keyed={(it: any) => it.id}>
                          {(it$: () => any) => (
                            <li>{it$().t}</li>
                          )}
                        </For>
                      </ul>
                      <Show when={o$().canRefund}>
                        <button type="button" data-slot="button" data-variant="outline" data-size="sm" data-agent-confirm="Refund an order." onClick={() => controller.refund(o$().id)}>Refund</button>
                      </Show>
                    </div>
                  </div>
                </Show>
              </div>
            )}
          </For>
          <Show when={state().empty}>
            <p data-slot="dashboard-orders-empty">No orders with this status.</p>
          </Show>
        </div>
      </div>
    </section>
  )
}
