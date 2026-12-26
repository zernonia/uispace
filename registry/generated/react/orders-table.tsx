'use client'
// Generated from registry/orders-table/orders-table.spec.mjs: edit the spec, then run `pnpm generate`.
// Orders: a sortable table narrowed by a status filter and a search, with counts per status.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function OrdersTable(props: OrdersTableProps) {
  const [controller] = useState(() => createOrdersTable({ heading: props.heading, subheading: props.subheading, orders: props.orders, currency: props.currency }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setOrders(props.orders), [controller, props.orders])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'orders-table', controller: controller, agent: {'actions':{'status':'Show one status: pass it as on the filter.','search':'Filter the orders: pass the search text.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="orders-table" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="orders-table-bar">
        <ul>
          {state.counts.map((c) => (
            <li key={c.id}>
              <button type="button" aria-pressed={c.on ? 'true' : 'false'} onClick={() => controller.status(c.id)}>{c.label}<b>{c.n}</b></button>
            </li>
          ))}
        </ul>
        <div>
          <ExpandingSearch onQuery={($event) => controller.search($event.query)} />
          <NativeSelect options={state.options} value={state.status} onValueChange={($event) => controller.status($event.value)} />
        </div>
      </div>
      <DataTable columns={state.columns} rows={state.rows} />
      <p data-slot="block-note" aria-live="polite">{state.shown}</p>
    </section>
  )
}
