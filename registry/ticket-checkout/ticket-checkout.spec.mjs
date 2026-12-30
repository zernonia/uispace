import { defineComponent, el, text, each, when, use } from '../spec.mjs'
import { section, head, panel } from '../_block-parts.mjs'
import EventTicket from '../event-ticket/event-ticket.spec.mjs'
import CreditCard from '../credit-card/credit-card.spec.mjs'

export default defineComponent({
  name: 'TicketCheckout',
  slug: 'ticket-checkout',
  block: 'Commerce',
  description: 'Ticket checkout: the card fills in as you type and turns over for the security code; paying swaps it for your ticket.',
  controller: { create: 'createTicketCheckout', from: '@uispace/core/blocks/ticket-checkout', types: [] },
  props: [
    { name: 'heading', type: 'string', sync: 'setHeading', optional: true },
    { name: 'subheading', type: 'string', sync: 'setSubheading', optional: true },
    { name: 'event', type: 'string', sync: 'setEvent' },
    { name: 'date', type: 'string', sync: 'setDate' },
    { name: 'venue', type: 'string', sync: 'setVenue' },
    { name: 'price', type: 'number', sync: 'setPrice' },
    { name: 'currency', type: 'string', sync: 'setCurrency', optional: true },
    { name: 'seat', type: 'string', sync: 'setSeat', optional: true },
  ],
  events: [
    { name: 'pay', type: '{ name: string; total: number }', option: 'onPay' },
  ],
  slots: [],
  // What an AI agent may do with it (the agent bridge, @uispace/core/agent).
  agent: {
    actions: {
      pay: 'Pay for the ticket with the card details in the form.',
    },
    // A person approves these first.
    confirm: { pay: 'Pay for the ticket with the card details in the form.' },
    // Never read out to an agent.
    secret: ['number', 'expiry', 'cvc'],
  },
  mount: 'root',
  template: section('ticket-checkout', [
    head(),
    el('div', { 'data-slot': 'ticket-checkout-grid' }, [
      panel('pay', 'Payment', [
        el('form', { 'data-slot': 'ticket-checkout-form', novalidate: '' }, [
          el('p', { 'data-slot': 'ticket-checkout-item' }, [el('b', {}, [text('state.event')]), el('small', {}, [text('state.date'), ' · ', text('state.venue')]), el('span', {}, [text('state.money')])]),
          el('label', {}, ['Name on card', el('input', { 'data-slot': 'input', name: 'name', autocomplete: 'cc-name', placeholder: 'Ada Lovelace', ':disabled': 'state.paid' })]),
          el('label', {}, ['Card number', el('input', { 'data-slot': 'input', name: 'number', inputmode: 'numeric', autocomplete: 'cc-number', placeholder: '4242 4242 4242 4242', ':disabled': 'state.paid' })]),
          el('div', {}, [
            el('label', {}, ['Expiry', el('input', { 'data-slot': 'input', name: 'expiry', inputmode: 'numeric', autocomplete: 'cc-exp', placeholder: 'MM/YY', ':disabled': 'state.paid' })]),
            el('label', {}, ['CVC', el('input', { 'data-slot': 'input', name: 'cvc', inputmode: 'numeric', autocomplete: 'cc-csc', placeholder: '123', ':disabled': 'state.paid' })]),
          ]),
          when('state.error', el('p', { 'data-slot': 'ticket-checkout-error', role: 'alert' }, [text('state.error')])),
          el('button', { type: 'submit', 'data-slot': 'button', 'data-variant': 'solid', 'data-agent-confirm': 'Pay for the ticket with the card details in the form.', ':disabled': 'state.paid' }, [text('state.payLabel')]),
        ]),
      ]),
      el('div', { 'data-slot': 'ticket-checkout-stage', 'aria-live': 'polite' }, [
        when('state.paid',
          use(EventTicket, { ':event': 'state.event', ':date': 'state.date', ':venue': 'state.venue', ':seat': 'state.seat', ':holder': 'state.holder', ':code': 'state.code' }),
          use(CreditCard, { ':number': 'state.number', ':name': 'state.name', ':expiry': 'state.expiry', ':cvc': 'state.cvc', ':flipped': 'state.flipped' })),
      ]),
    ]),
  ]),
  demo: { props: { heading: "'Get your ticket'", subheading: "'Your card fills in as you type.'", event: "'Motion Meetup Lisbon'", date: "'Fri 23 Jan · 19:00'", venue: "'LX Factory, Lisbon'", price: '24', currency: "'EUR'", seat: "'GA · Row 4'" }, events: { pay: '`Paid ${e.total} as ${e.name}`' } },
})
