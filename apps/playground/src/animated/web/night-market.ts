// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineCtaCountdown } from '@registry/web/cta-countdown'
import { defineEventsList } from '@registry/web/events-list'
import { defineFeaturesGrid } from '@registry/web/features-grid'
import { defineTeamMembers } from '@registry/web/team-members'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineLanterns } from '@registry/web/lanterns'
import { defineFireflies } from '@registry/web/fireflies'
import { faqs, footer, nav, nights, stalls, traders, themeStyle } from '../template-content/night-market'

// Night market: Lantern Row, a monthly night market by the canal: lanterns rising behind the hero, a countdown to the next night, dates, what is on, the traders and fireflies over the footer.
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
  main.dataset.template = 'night-market'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineCtaCountdown()
  defineEventsList()
  defineFeaturesGrid()
  defineTeamMembers()
  defineFaqSplit()
  defineFooterNewsletter()
  defineLanterns()
  defineFireflies()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Lantern Row' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'nights' })
  Object.assign(b0, { cta: 'Next night' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'Free entry · first Saturday of every month' })
  Object.assign(b1, { title: 'Two thousand lanterns and forty kitchens' })
  Object.assign(b1, { subtitle: 'Dumplings, live brass and lanterns along the canal, from five till eleven. Bring friends, bring the dog, bring cash for the churro van.' })
  Object.assign(b1, { primary: 'Plan your night' })
  Object.assign(b1, { secondary: 'Trade with us' })
  const s1 = document.createElement('us-lanterns')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-cta-countdown')
  Object.assign(b2, { title: 'The lanterns go up in' })
  Object.assign(b2, { subtitle: 'Lunar New Year night, Canal Yard.' })
  Object.assign(b2, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  Object.assign(b2, { button: 'Add to calendar' })
  const b3 = document.createElement('us-events-list')
  Object.assign(b3, { heading: 'Coming nights' })
  Object.assign(b3, { subheading: 'Plus workshops to make your own lantern.' })
  Object.assign(b3, { events: nights })
  const b4 = document.createElement('us-features-grid')
  Object.assign(b4, { title: 'What is on' })
  Object.assign(b4, { subtitle: 'Every night, rain or shine.' })
  Object.assign(b4, { items: stalls })
  const b5 = document.createElement('us-team-members')
  Object.assign(b5, { heading: 'Meet the traders' })
  Object.assign(b5, { subheading: 'Tap a card to see their stall.' })
  Object.assign(b5, { people: traders })
  const b6 = document.createElement('us-faq-split')
  Object.assign(b6, { title: 'Before you come' })
  Object.assign(b6, { subtitle: 'Anything else: hello@lanternrow.co' })
  Object.assign(b6, { items: faqs })
  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Lantern Row' })
  Object.assign(b7, { tagline: 'A night market by the canal.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Manchester' })
  Object.assign(b7, { heading: 'Know the next night first' })
  Object.assign(b7, { text: 'Dates, new traders and the brass band’s set times. One email a month.' })
  Object.assign(b7, { placeholder: 'you@example.com' })
  const s7 = document.createElement('us-fireflies')

  main.append(section(b0), section(b1, s1, 'lanterns'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'fireflies'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
