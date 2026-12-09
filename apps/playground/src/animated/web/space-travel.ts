// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineEventsList } from '@registry/web/events-list'
import { defineTestimonialsCarousel } from '@registry/web/testimonials-carousel'
import { definePricingCompare } from '@registry/web/pricing-compare'
import { defineCtaCountdown } from '@registry/web/cta-countdown'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineBlackHole } from '@registry-pro/web/black-hole'
import { defineStarfield } from '@registry-pro/web/starfield'
import { compare, footer, journey, launches, menus, numbers, tiers, voices, themeStyle } from '../template-content/space-travel'

// Space travel: Orbital, seats to space: a black-hole hero with lensed light, launch numbers that count up, the journey in three acts, launch dates with seats running out, tickets compared and a countdown under the stars.
const section = (el: HTMLElement, scene?: HTMLElement, name?: string) => {
  const wrap = document.createElement('div')
  wrap.dataset.slot = 'template-section'
  if (scene && name) {
    wrap.dataset.backdrop = name
    wrap.append(scene)
  }
  wrap.append(el)
  return wrap
}

export function mount(root: HTMLElement) {
  const main = document.createElement('main')
  main.dataset.template = 'space-travel'
  main.dataset.uvScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroCentered()
  defineStatsCounters()
  defineFeaturesAlternating()
  defineEventsList()
  defineTestimonialsCarousel()
  definePricingCompare()
  defineCtaCountdown()
  defineFooterColumns()
  defineBlackHole()
  defineStarfield()
  const b0 = document.createElement('uv-navbar-mega')
  Object.assign(b0, { brand: 'ORBITAL' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Safety', 'Crew'] })
  Object.assign(b0, { cta: 'Reserve a seat' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'Flight 31 boards in January' })
  Object.assign(b1, { title: 'The view is worth the training' })
  Object.assign(b1, { subtitle: 'Eleven minutes, three days or a week in orbit. Six weeks of training, a window seat and a crew who have flown it before.' })
  Object.assign(b1, { primary: 'Reserve a seat' })
  Object.assign(b1, { secondary: 'Watch flight 30' })
  const s1 = document.createElement('uv-black-hole')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('uv-stats-counters')
  Object.assign(b2, { heading: 'Flown, and home safe' })
  Object.assign(b2, { subtitle: 'Every number since our first flight in 2024.' })
  Object.assign(b2, { items: numbers })
  const b3 = document.createElement('uv-features-alternating')
  Object.assign(b3, { heading: 'Your flight, start to splashdown' })
  Object.assign(b3, { items: journey })
  const b4 = document.createElement('uv-events-list')
  Object.assign(b4, { heading: 'Next launches' })
  Object.assign(b4, { subheading: 'Seats are released three months out. Some go fast.' })
  Object.assign(b4, { events: launches })
  const b5 = document.createElement('uv-testimonials-carousel')
  Object.assign(b5, { heading: 'From the window seat' })
  Object.assign(b5, { items: voices })
  const b6 = document.createElement('uv-pricing-compare')
  Object.assign(b6, { title: 'Choose your trip' })
  Object.assign(b6, { plans: tiers })
  Object.assign(b6, { rows: compare })
  const b7 = document.createElement('uv-cta-countdown')
  Object.assign(b7, { title: 'Flight 31 lifts off in' })
  Object.assign(b7, { subtitle: 'Watch it live from the pad, or from the window.' })
  Object.assign(b7, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  Object.assign(b7, { button: 'Get a reminder' })
  const s7 = document.createElement('uv-starfield')

  const b8 = document.createElement('uv-footer-columns')
  Object.assign(b8, { brand: 'ORBITAL' })
  Object.assign(b8, { tagline: 'Seats to space, with a window.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { legal: '© 2026 Orbital Flight Co. Licensed by the FAA and ESA.' })
  main.append(section(b0), section(b1, s1, 'black-hole'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'starfield'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
