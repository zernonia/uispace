// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEventCalendar, type EventCalendarElement } from '@registry/web/event-calendar'
import { log } from '../../components/web/log'
import { studioWeek, shiftDay } from '../items'

export function mount(root: HTMLElement) {
  defineEventCalendar()
  let items = shiftDay
  let span = 'day'
  const el = document.createElement('us-event-calendar') as EventCalendarElement
  const apply = () => {
    el.items = items
    el.period = span
    el.date = '2027-03-10'
    el.now = '2027-03-10T09:40'
    el.from = 5
    el.to = 15
    el.step = 30
  }
  apply()

  el.addEventListener('itemschange', (event) => {
    const e = (event as CustomEvent).detail
    items = e.items
    apply()
    log(root, `${e.change}: ${e.item.title || "a new event"}, ${e.item.start.replace("T", " ")}`)
  })
  el.addEventListener('periodchange', (event) => {
    const e = (event as CustomEvent).detail
    span = e.period
    apply()
    log(root, `Showing the ${e.period}`)
  })
  root.append(el)
}
