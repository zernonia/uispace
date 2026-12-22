// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineHeroBooking, type HeroBookingElement } from '@registry/web/hero-booking'
import { log } from '../../components/web/log'
import { surfPhoto, surfChoices, surfDays } from '../items'

export function mount(root: HTMLElement) {
  defineHeroBooking()

  const el = document.createElement('us-hero-booking') as HeroBookingElement
  const apply = () => {
    el.heading = 'Stand up on your first morning'
    el.subheading = 'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.'
    el.image = surfPhoto
    el.alt = 'Three surfers riding the same small green wave'
    el.ink = 'dark'
    el.note = '4.9 from 1,280 first-timers'
    el.choices = surfChoices
    el.choicesLabel = 'Who’s surfing?'
    el.days = surfDays
    el.daysLabel = 'Which morning?'
    el.currency = 'EUR'
    el.done = '{what}, {when}. We’re holding your board.'
  }
  apply()

  el.addEventListener('book', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Booked ${e.choice} on ${e.day}`)
  })
  root.append(el)
}
