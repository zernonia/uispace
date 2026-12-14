'use client'
// Generated from registry/dashboard-orders/dashboard-orders.spec.mjs: edit the spec, then run `pnpm generate`.
// Recent orders: status tabs with counts, sortable totals and dates, and rows that open in place to show what was bought, with a refund.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createDashboardOrders, type Order } from '@uispace/core/blocks/dashboard-orders'

export interface DashboardOrdersProps {
  heading?: string
  orders: Order[]
  currency?: string
  onRefund?: (event: { id: string }) => void
}

export function DashboardOrders(props: DashboardOrdersProps) {
  const [controller] = useState(() => createDashboardOrders({ heading: props.heading, orders: props.orders, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRefund: props.onRefund })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setOrders(props.orders), [controller, props.orders])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'dashboard-orders', controller: controller, agent: {'actions':{'status':'Show one status: pass \'paid\', \'pending\', \'refunded\' or \'failed\'; \'\' shows all.','sort':'Sort by \'date\' or \'total\'; the same again reverses.','toggle':'Open or close an order’s lines: pass the order id.','refund':'Refund an order: pass the order id.'},'confirm':{'refund':'Refund an order.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="dashboard-orders" data-block="" ref={root} data-visible={state.visible ? '' : undefined}>
      <div data-slot="dashboard-orders-card">
        <header data-slot="dashboard-orders-head">
          <h2>{state.heading}</h2>
          <div data-slot="dashboard-orders-tabs" role="tablist" aria-label="Status">
            {state.tabs.map((t) => (
              <button key={t.id} type="button" role="tab" aria-selected={t.on ? 'true' : 'false'} onClick={() => controller.status(t.id)}>{t.label}<small>{t.n}</small></button>
            ))}
          </div>
        </header>
        <div data-slot="dashboard-orders-table" role="table" aria-label="Orders">
          <div data-slot="dashboard-orders-row" data-head="" role="row">
            <span role="columnheader">Order</span>
            <span role="columnheader">Customer</span>
            <span role="columnheader">Status</span>
            <span role="columnheader" aria-sort={state.sortDate}>
              <button type="button" data-slot="dashboard-orders-sort" onClick={() => controller.sort('date')}>Date</button>
            </span>
            <span role="columnheader" aria-sort={state.sortTotal}>
              <button type="button" data-slot="dashboard-orders-sort" onClick={() => controller.sort('total')}>Total</button>
            </span>
          </div>
          {state.rows.map((o) => (
            <div key={o.id} data-slot="dashboard-orders-group" role="rowgroup" data-open={o.open ? '' : undefined} style={{ '--i': o.i } as CSSProperties}>
              <div data-slot="dashboard-orders-row" role="row">
                <span role="cell">
                  <button type="button" data-slot="dashboard-orders-id" aria-expanded={o.open ? 'true' : 'false'} onClick={() => controller.toggle(o.id)}>#{o.id}</button>
                </span>
                <span role="cell" data-slot="dashboard-orders-who">
                  <i aria-hidden="true">{o.initials}</i>
                  <span><b>{o.customer}</b><small>{o.email}</small></span>
                </span>
                <span role="cell">
                  <span data-slot="dashboard-orders-status" data-status={o.status}>{o.word}</span>
                </span>
                <span role="cell" data-slot="dashboard-orders-date">{o.date}</span>
                <span role="cell" data-slot="dashboard-orders-total">{o.money}</span>
              </div>
              {o.open ? (
                <div data-slot="dashboard-orders-detail" role="row">
                  <div role="cell">
                    <small>{o.count}</small>
                    <ul>
                      {o.list.map((it) => (
                        <li key={it.id}>{it.t}</li>
                      ))}
                    </ul>
                    {o.canRefund ? (
                      <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.refund(o.id)}>Refund</button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
          {state.empty ? (
            <p data-slot="dashboard-orders-empty">No orders with this status.</p>
          ) : null}
        </div>
      </div>
    </section>
  )
}
