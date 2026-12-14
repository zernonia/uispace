// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEventTicket, type EventTicketElement } from '@registry/web/event-ticket'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEventTicket()

  const el = document.createElement('us-event-ticket') as EventTicketElement
  const apply = () => {
    el.event = 'Motion Summit 2026'
    el.date = 'Sat 14 Nov · 18:30'
    el.venue = 'LX Factory, Lisbon'
    el.seat = 'Row F · 12'
    el.holder = 'Ada Lovelace'
    el.code = 'MS26-F12-8841'
    el.hue = 160
  }
  apply()

  el.addEventListener('tear', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Tore ${e.code}`)
  })
  root.append(el)
}
