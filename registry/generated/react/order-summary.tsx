'use client'
// Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createOrderSummary, type OrderLine } from '@uispace/core/order-summary'

export interface OrderSummaryProps {
  lines: OrderLine[]
  currency?: string
  freeOver?: number
  shipping?: number
  codes?: Record<string, number>
  onCheckout?: (event: { total: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function OrderSummary(props: OrderSummaryProps) {
  const [controller] = useState(() => createOrderSummary({ lines: props.lines, currency: props.currency, freeOver: props.freeOver, shipping: props.shipping, codes: props.codes }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCheckout: props.onCheckout })
  })
  useEffect(() => controller.setLines(props.lines), [controller, props.lines])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setFreeOver(props.freeOver), [controller, props.freeOver])
  useEffect(() => controller.setShipping(props.shipping), [controller, props.shipping])
  useEffect(() => controller.setCodes(props.codes), [controller, props.codes])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'order-summary', controller: controller, agent: {'actions':{'inc':'Add one of a line: pass its id.','dec':'Take one off a line: pass its id.','remove':'Remove a line from the order: pass its id.','type':'Write a promo code in the field: pass the code.','apply':'Apply the promo code in the field.','clearCode':'Take the promo code off.','checkout':'Check out with the order as it is.'},'confirm':{'checkout':'Check out with the order as it is.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="order-summary" data-us="" ref={root} className={props.className}>
      <header data-slot="order-summary-head"><h3>Your order</h3><small>{state.count}</small></header>
      <ul data-slot="order-summary-lines">
        {state.lines.map((x) => (
          <li key={x.id} data-slot="order-summary-line" style={{ '--hue': x.hue, '--i': x.i } as CSSProperties}>
            <span data-slot="order-summary-thumb" aria-hidden="true">
              {x.image ? (
                <img data-slot="order-summary-image" alt="" draggable="false" decoding="async" src={x.image} />
              ) : null}
              {x.initial}
            </span>
            <span data-slot="order-summary-what"><b>{x.name}</b><small>{x.variant}</small></span>
            <span data-slot="order-summary-qty" role="group" aria-label={'Quantity of ' + x.name}>
              <button type="button" aria-label="Fewer" disabled={x.one} onClick={() => controller.dec(x.id)}>−</button>
              <output aria-live="polite">{x.qty}</output>
              <button type="button" aria-label="More" onClick={() => controller.inc(x.id)}>+</button>
            </span>
            <b data-slot="order-summary-price">{x.total}</b>
            <button type="button" data-slot="order-summary-remove" aria-label={'Remove ' + x.name} onClick={() => controller.remove(x.id)}>×</button>
          </li>
        ))}
      </ul>
      {state.empty ? (
        <p data-slot="order-summary-empty">Your bag is empty.</p>
      ) : null}
      {state.nudge ? (
        <div data-slot="order-summary-free" style={{ '--pct': state.freePct } as CSSProperties}>
          <small>{state.nudge}</small>
          <span aria-hidden="true"></span>
        </div>
      ) : null}
      <div data-slot="order-summary-promo" data-bad={state.bad ? '' : undefined}>
        <input data-slot="order-summary-code" placeholder="Promo code" aria-label="Promo code" autoComplete="off" />
        <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.apply()}>Apply</button>
      </div>
      <dl data-slot="order-summary-totals">
        <div><dt>Subtotal</dt><dd>{state.subtotal}</dd></div>
        {state.hasDiscount ? (
          <div data-slot="order-summary-discount">
            <dt>
              {'Code '}
              {state.code}
              {' '}
              <button type="button" aria-label="Remove code" onClick={() => controller.clearCode()}>×</button>
            </dt>
            <dd>{state.discount}</dd>
          </div>
        ) : null}
        <div><dt>Shipping</dt><dd>{state.shipping}</dd></div>
        <div data-slot="order-summary-total"><dt>Total</dt><dd aria-live="polite">{state.total}</dd></div>
      </dl>
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Check out with the order as it is." disabled={state.empty} onClick={() => controller.checkout()}>Check out</button>
    </section>
  )
}
