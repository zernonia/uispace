// Generated from registry/ticket-checkout/ticket-checkout.spec.mjs: edit the spec, then run `pnpm generate`.
// Ticket checkout: the card fills in as you type and turns over for the security code; paying swaps it for your ticket.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createTicketCheckout } from '@uispace/core/blocks/ticket-checkout'
import { EventTicket } from './event-ticket'
import { CreditCard } from './credit-card'

export interface TicketCheckoutProps {
  heading?: string
  subheading?: string
  event: string
  date: string
  venue: string
  price: number
  currency?: string
  seat?: string
  onPay?: (event: { name: string; total: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function TicketCheckout(props: TicketCheckoutProps) {
  const controller = createTicketCheckout({
    heading: props.heading,
    subheading: props.subheading,
    event: props.event,
    date: props.date,
    venue: props.venue,
    price: props.price,
    currency: props.currency,
    seat: props.seat,
    onPay: (event) => props.onPay?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.event, (value) => controller.setEvent(value))
  createEffect(() => props.date, (value) => controller.setDate(value))
  createEffect(() => props.venue, (value) => controller.setVenue(value))
  createEffect(() => props.price, (value) => controller.setPrice(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.seat, (value) => controller.setSeat(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ticket-checkout', controller: controller, agent: {'actions':{'pay':'Pay for the ticket with the card details in the form.'},'confirm':{'pay':'Pay for the ticket with the card details in the form.'},'secret':['number','expiry','cvc']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="ticket-checkout" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="ticket-checkout-grid">
        <article data-slot="block-panel" data-panel="pay">
          <header data-slot="block-panel-head"><h3>Payment</h3></header>
          <form data-slot="ticket-checkout-form" novalidate="">
            <p data-slot="ticket-checkout-item">
              <b>{state().event}</b>
              <small>{state().date}{' · '}{state().venue}</small>
              <span>{state().money}</span>
            </p>
            <label>
              Name on card
              <input data-slot="input" name="name" autocomplete="cc-name" placeholder="Ada Lovelace" disabled={state().paid} />
            </label>
            <label>
              Card number
              <input data-slot="input" name="number" inputmode="numeric" autocomplete="cc-number" placeholder="4242 4242 4242 4242" disabled={state().paid} />
            </label>
            <div>
              <label>
                Expiry
                <input data-slot="input" name="expiry" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" disabled={state().paid} />
              </label>
              <label>
                CVC
                <input data-slot="input" name="cvc" inputmode="numeric" autocomplete="cc-csc" placeholder="123" disabled={state().paid} />
              </label>
            </div>
            <Show when={state().error}>
              <p data-slot="ticket-checkout-error" role="alert">{state().error}</p>
            </Show>
            <button type="submit" data-slot="button" data-variant="solid" data-agent-confirm="Pay for the ticket with the card details in the form." disabled={state().paid}>{state().payLabel}</button>
          </form>
        </article>
        <div data-slot="ticket-checkout-stage" aria-live="polite">
          <Show when={state().paid} fallback={<CreditCard number={state().number} name={state().name} expiry={state().expiry} cvc={state().cvc} flipped={state().flipped} />}>
            <EventTicket event={state().event} date={state().date} venue={state().venue} seat={state().seat} holder={state().holder} code={state().code} />
          </Show>
        </div>
      </div>
    </section>
  )
}
