// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEventsList, type EventsListElement } from '@registry/web/events-list'
import { log } from '../../components/web/log'
import { upcomingEvents } from '../items'

export function mount(root: HTMLElement) {
  defineEventsList()

  const el = document.createElement('us-events-list') as EventsListElement
  const apply = () => {
    el.heading = 'Come and say hello'
    el.subheading = 'Workshops, office hours and meetups, online and in a city near you.'
    el.events = upcomingEvents
  }
  apply()

  el.addEventListener('rsvp', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.going ? "Going to" : "Not going to"} ${e.id}`)
  })
  root.append(el)
}
