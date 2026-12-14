// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTicketCheckout, type TicketCheckoutElement } from '@registry/web/ticket-checkout'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineTicketCheckout()

  const el = document.createElement('us-ticket-checkout') as TicketCheckoutElement
  const apply = () => {
    el.heading = 'Get your ticket'
    el.subheading = 'Your card fills in as you type.'
    el.event = 'Motion Meetup Lisbon'
    el.date = 'Fri 23 Jan · 19:00'
    el.venue = 'LX Factory, Lisbon'
    el.price = 24
    el.currency = 'EUR'
    el.seat = 'GA · Row 4'
  }
  apply()

  el.addEventListener('pay', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Paid ${e.total} as ${e.name}`)
  })
  root.append(el)
}
