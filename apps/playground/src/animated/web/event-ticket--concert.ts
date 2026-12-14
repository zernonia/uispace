// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEventTicket, type EventTicketElement } from '@registry/web/event-ticket'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEventTicket()

  const el = document.createElement('us-event-ticket') as EventTicketElement
  const apply = () => {
    el.event = 'Night Bloom · Live'
    el.date = 'Fri 4 Dec · 21:00'
    el.venue = 'Coliseu, Porto'
    el.seat = 'Floor · GA'
    el.holder = 'Kofi Mensah'
    el.code = 'NB-GA-2231'
    el.hue = 25
  }
  apply()

  el.addEventListener('tear', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Tore ${e.code}`)
  })
  root.append(el)
}
