// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineEventsList } from '@registry/web/events-list'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineTeamGrid } from '@registry/web/team-grid'
import { definePricingCompare } from '@registry/web/pricing-compare'
import { defineCtaCountdown } from '@registry/web/cta-countdown'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineOrrery } from '@registry-pro/web/orrery'
import { defineRingedPlanet } from '@registry-pro/web/ringed-planet'
import { compare, exhibits, footer, nav, shows, team, tiers, themeStyle } from '../template-content/planetarium'

// Planetarium: Orrery, a city planetarium: a brass orrery turning behind the hero, tonight’s shows, the exhibits, the people under the dome, memberships compared and a countdown beside a ringed planet.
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
  main.dataset.template = 'planetarium'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineEventsList()
  defineFeaturesAlternating()
  defineTeamGrid()
  definePricingCompare()
  defineCtaCountdown()
  defineFooterColumns()
  defineOrrery()
  defineRingedPlanet()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Orrery' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'shows' })
  Object.assign(b0, { cta: 'Book tickets' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { title: 'The whole sky, under one roof' })
  Object.assign(b1, { badge: 'Open late every Friday' })
  Object.assign(b1, { subtitle: 'Live shows in a twenty-one-metre dome, a brass solar system three storeys tall and telescopes on the roof.' })
  Object.assign(b1, { primary: 'See tonight’s shows' })
  Object.assign(b1, { secondary: 'Plan a visit' })
  const s1 = document.createElement('us-orrery')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-events-list')
  Object.assign(b2, { heading: 'Shows this week' })
  Object.assign(b2, { events: shows })
  Object.assign(b2, { subheading: 'Relaxed sessions every Sunday morning.' })
  const b3 = document.createElement('us-features-alternating')
  Object.assign(b3, { items: exhibits })
  Object.assign(b3, { heading: 'Inside the building' })
  const b4 = document.createElement('us-team-grid')
  Object.assign(b4, { title: 'Under the dome' })
  Object.assign(b4, { members: team })
  Object.assign(b4, { subtitle: 'The people who run the sky.' })
  const b5 = document.createElement('us-pricing-compare')
  Object.assign(b5, { title: 'Become a member' })
  Object.assign(b5, { plans: tiers })
  Object.assign(b5, { rows: compare })
  const b6 = document.createElement('us-cta-countdown')
  Object.assign(b6, { title: 'Saturn is at its best in' })
  Object.assign(b6, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  Object.assign(b6, { subtitle: 'Roof telescopes open for members first.' })
  Object.assign(b6, { button: 'Get a reminder' })
  const s6 = document.createElement('us-ringed-planet')
  Object.assign(s6, { speed: 0.5 })
  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'Orrery' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { tagline: 'The city’s planetarium since 1891.' })
  Object.assign(b7, { legal: '© 2026 Orrery Trust. Registered charity 1180412.' })
  main.append(section(b0), section(b1, s1, 'orrery'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'ringed-planet'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
