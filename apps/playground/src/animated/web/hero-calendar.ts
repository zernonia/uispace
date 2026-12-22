// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroCalendar, type HeroCalendarElement } from '@registry/web/hero-calendar'
import { log } from '../../components/web/log'
import { weekEvents, weekInvites } from '../items'

export function mount(root: HTMLElement) {
  defineHeroCalendar()

  const el = document.createElement('us-hero-calendar') as HeroCalendarElement
  const apply = () => {
    el.heading = 'A calendar that protects your time'
    el.subheading = 'Mark the hours you need to think. Meetings go around them, and everyone hears why.'
    el.button = 'Get notified'
    el.note = 'One email, the minute it’s live.'
    el.days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
    el.events = weekEvents
    el.invites = weekInvites
    el.invite = 'Send it a meeting'
    el.hint = 'Drag a meeting onto a focus block.'
    el.moved = '{title} moved to {when}. {who} knows why.'
  }
  apply()

  el.addEventListener('subscribe', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Subscribed ${e.email}`)
  })
  el.addEventListener('move', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Moved ${e.id}`)
  })
  root.append(el)
}
