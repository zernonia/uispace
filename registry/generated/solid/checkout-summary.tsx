// Generated from registry/checkout-summary/checkout-summary.spec.mjs: edit the spec, then run `pnpm generate`.
// Checkout on one screen: delivery choices beside the order, a total that includes the chosen delivery, and Place order turning into a drawn tick.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createCheckoutSummary, type CheckoutLine, type Delivery } from '@uispace/core/blocks/checkout-summary'

import { Radio, RadioGroup } from '@ui-sdk/solid/radio'

export interface CheckoutSummaryProps {
  lines: CheckoutLine[]
  deliveries: Delivery[]
  currency?: string
  tax?: number
  onPlace?: (event: { total: number; delivery: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function CheckoutSummary(props: CheckoutSummaryProps) {
  const controller = createCheckoutSummary({
    lines: props.lines,
    deliveries: props.deliveries,
    currency: props.currency,
    tax: props.tax,
    onPlace: (event) => props.onPlace?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.lines, (value) => controller.setLines(value))
  createEffect(() => props.deliveries, (value) => controller.setDeliveries(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.tax, (value) => controller.setTax(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'checkout-summary', controller: controller, agent: {'actions':{'delivery':'Choose a delivery option: pass its id.','place':'Place the order with the chosen delivery.','reset':'Start the checkout again.'},'confirm':{'place':'Place the order with the chosen delivery.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="checkout-summary" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <div data-slot="checkout-summary-grid" data-done={state().done ? '' : undefined}>
        <div data-slot="checkout-summary-main">
          <Show when={!state().done} fallback={<div data-slot="checkout-summary-done" role="status">
            <svg viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="24"></circle>
              <path d="M15 27l7 7 15-16"></path>
            </svg>
            <h2>Order placed</h2>
            <p>
              {'Order '}
              <b>{state().order}</b>
              {' arrives '}
              {state().when}
              . A receipt is on its way.
            </p>
            <button type="button" data-slot="button" data-variant="outline" data-size="sm" onClick={() => controller.reset()}>Back to checkout</button>
          </div>}>
            <div data-slot="checkout-summary-form">
              <h2>Delivery</h2>
              <div data-slot="checkout-summary-address">
                <b>Ada Lovelace</b>
                <span>12 Rua da Rosa, 1200-385 Lisbon, Portugal</span>
                <button type="button">Change</button>
              </div>
              <RadioGroup data-part="checkout-summary-options" data-variant="tiles" aria-label="Delivery speed" value={state().deliveryPick} onValueChange={($value: any) => controller.delivery($value)}>
                <For each={state().deliveries} keyed={(d: any) => d.id}>
                  {(d$: () => any) => (
                    <Radio value={d$().id} disabled={state().busy}>
                      <i aria-hidden="true"></i>
                      <span><b>{d$().label}</b><small>{d$().days}</small></span>
                      <span>{d$().money}</span>
                    </Radio>
                  )}
                </For>
              </RadioGroup>
              <button type="button" data-slot="checkout-summary-place" data-agent-confirm="Place the order with the chosen delivery." data-busy={state().busy ? '' : undefined} onClick={() => controller.place()}>{state().button}</button>
            </div>
          </Show>
        </div>
        <aside data-slot="checkout-summary-order">
          <h3>Your order</h3>
          <ul>
            <For each={state().lines} keyed={(x: any) => x.id}>
              {(x$: () => any) => (
                <li style={{ '--i': x$().i, '--hue': x$().hue }}>
                  <span data-slot="checkout-summary-thumb" aria-hidden="true">
                    <Show when={x$().image}>
                      <img data-slot="checkout-summary-image" alt="" draggable="false" decoding="async" src={x$().image} />
                    </Show>
                    {x$().mark}
                    <small>{x$().qty}</small>
                  </span>
                  <span><b>{x$().name}</b><small>{x$().variant}</small></span>
                  <span>{x$().money}</span>
                </li>
              )}
            </For>
          </ul>
          <dl>
            <div><dt>Subtotal</dt><dd>{state().sub}</dd></div>
            <div>
              <dt>Delivery</dt>
              <dd data-slot="checkout-summary-tick">{state().ship}</dd>
            </div>
            <div><dt>Tax</dt><dd>{state().tax}</dd></div>
            <div data-slot="checkout-summary-total"><dt>Total</dt><dd aria-live="polite">{state().total}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
