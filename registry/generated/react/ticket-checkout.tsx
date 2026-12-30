'use client'
// Generated from registry/ticket-checkout/ticket-checkout.spec.mjs: edit the spec, then run `pnpm generate`.
// Ticket checkout: the card fills in as you type and turns over for the security code; paying swaps it for your ticket.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function TicketCheckout(props: TicketCheckoutProps) {
  const [controller] = useState(() => createTicketCheckout({ heading: props.heading, subheading: props.subheading, event: props.event, date: props.date, venue: props.venue, price: props.price, currency: props.currency, seat: props.seat }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onPay: props.onPay })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setEvent(props.event), [controller, props.event])
  useEffect(() => controller.setDate(props.date), [controller, props.date])
  useEffect(() => controller.setVenue(props.venue), [controller, props.venue])
  useEffect(() => controller.setPrice(props.price), [controller, props.price])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setSeat(props.seat), [controller, props.seat])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ticket-checkout', controller: controller, agent: {'actions':{'pay':'Pay for the ticket with the card details in the form.'},'confirm':{'pay':'Pay for the ticket with the card details in the form.'},'secret':['number','expiry','cvc']} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="ticket-checkout" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="ticket-checkout-grid">
        <article data-slot="block-panel" data-panel="pay">
          <header data-slot="block-panel-head"><h3>Payment</h3></header>
          <form data-slot="ticket-checkout-form" noValidate>
            <p data-slot="ticket-checkout-item">
              <b>{state.event}</b>
              <small>{state.date}{' · '}{state.venue}</small>
              <span>{state.money}</span>
            </p>
            <label>
              Name on card
              <input data-slot="input" name="name" autoComplete="cc-name" placeholder="Ada Lovelace" disabled={state.paid} />
            </label>
            <label>
              Card number
              <input data-slot="input" name="number" inputMode="numeric" autoComplete="cc-number" placeholder="4242 4242 4242 4242" disabled={state.paid} />
            </label>
            <div>
              <label>
                Expiry
                <input data-slot="input" name="expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" disabled={state.paid} />
              </label>
              <label>
                CVC
                <input data-slot="input" name="cvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" disabled={state.paid} />
              </label>
            </div>
            {state.error ? (
              <p data-slot="ticket-checkout-error" role="alert">{state.error}</p>
            ) : null}
            <button type="submit" data-slot="button" data-variant="solid" data-agent-confirm="Pay for the ticket with the card details in the form." disabled={state.paid}>{state.payLabel}</button>
          </form>
        </article>
        <div data-slot="ticket-checkout-stage" aria-live="polite">
          {state.paid ? (
            <EventTicket event={state.event} date={state.date} venue={state.venue} seat={state.seat} holder={state.holder} code={state.code} />
          ) : (
            <CreditCard number={state.number} name={state.name} expiry={state.expiry} cvc={state.cvc} flipped={state.flipped} />
          )}
        </div>
      </div>
    </section>
  )
}
