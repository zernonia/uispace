// Generated from registry/order-summary/order-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// An order summary whose totals follow the quantities as they step up and down; lines can be removed, a promo code takes its discount off, and shipping turns free past a threshold.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createOrderSummary, type OrderLine } from '@uispace/core/order-summary'

export interface OrderSummaryProps {
  lines: OrderLine[]
  currency?: string
  freeOver?: number
  shipping?: number
  codes?: Record<string, number>
  onCheckout?: (event: { total: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function OrderSummary(props: OrderSummaryProps) {
  const controller = createOrderSummary({
    lines: props.lines,
    currency: props.currency,
    freeOver: props.freeOver,
    shipping: props.shipping,
    codes: props.codes,
    onCheckout: (event) => props.onCheckout?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.freeOver, (value) => controller.setFreeOver(value))
  createEffect(() => props.shipping, (value) => controller.setShipping(value))
  createEffect(() => props.codes, (value) => controller.setCodes(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'order-summary', controller: controller, agent: {'actions':{'inc':'Add one of a line: pass its id.','dec':'Take one off a line: pass its id.','remove':'Remove a line from the order: pass its id.','type':'Write a promo code in the field: pass the code.','apply':'Apply the promo code in the field.','clearCode':'Take the promo code off.','checkout':'Check out with the order as it is.'},'confirm':{'checkout':'Check out with the order as it is.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="order-summary" data-us="" ref={root} class={props.class}>
      <header data-slot="order-summary-head"><h3>Your order</h3><small>{state().count}</small></header>
      <ul data-slot="order-summary-lines">
        <For each={state().lines} keyed={(x: any) => x.id}>
          {(x$: () => any) => (
            <li data-slot="order-summary-line" style={{ '--hue': x$().hue, '--i': x$().i }}>
              <span data-slot="order-summary-thumb" aria-hidden="true">
                <Show when={x$().image}>
                  <img data-slot="order-summary-image" alt="" draggable="false" decoding="async" src={x$().image} />
                </Show>
                {x$().initial}
              </span>
              <span data-slot="order-summary-what"><b>{x$().name}</b><small>{x$().variant}</small></span>
              <span data-slot="order-summary-qty" role="group" aria-label={'Quantity of ' + x$().name}>
                <button type="button" aria-label="Fewer" disabled={x$().one} onClick={() => controller.dec(x$().id)}>−</button>
                <output aria-live="polite">{x$().qty}</output>
                <button type="button" aria-label="More" onClick={() => controller.inc(x$().id)}>+</button>
              </span>
              <b data-slot="order-summary-price">{x$().total}</b>
              <button type="button" data-slot="order-summary-remove" aria-label={'Remove ' + x$().name} onClick={() => controller.remove(x$().id)}>×</button>
            </li>
          )}
        </For>
      </ul>
      <Show when={state().empty}>
        <p data-slot="order-summary-empty">Your bag is empty.</p>
      </Show>
      <Show when={state().nudge}>
        <div data-slot="order-summary-free" style={{ '--pct': state().freePct }}>
          <small>{state().nudge}</small>
          <span aria-hidden="true"></span>
        </div>
      </Show>
      <div data-slot="order-summary-promo" data-bad={state().bad ? '' : undefined}>
        <input data-slot="order-summary-code" placeholder="Promo code" aria-label="Promo code" autocomplete="off" />
        <button type="button" data-slot="button" data-variant="outline" onClick={() => controller.apply()}>Apply</button>
      </div>
      <dl data-slot="order-summary-totals">
        <div><dt>Subtotal</dt><dd>{state().subtotal}</dd></div>
        <Show when={state().hasDiscount}>
          <div data-slot="order-summary-discount">
            <dt>
              {'Code '}
              {state().code}
              {' '}
              <button type="button" aria-label="Remove code" onClick={() => controller.clearCode()}>×</button>
            </dt>
            <dd>{state().discount}</dd>
          </div>
        </Show>
        <div><dt>Shipping</dt><dd>{state().shipping}</dd></div>
        <div data-slot="order-summary-total"><dt>Total</dt><dd aria-live="polite">{state().total}</dd></div>
      </dl>
      <button type="button" data-slot="button" data-variant="solid" data-size="lg" data-agent-confirm="Check out with the order as it is." disabled={state().empty} onClick={() => controller.checkout()}>Check out</button>
    </section>
  )
}
