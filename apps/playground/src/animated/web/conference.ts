// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineCtaCountdown } from '@registry/web/cta-countdown'
import { defineEventsList } from '@registry/web/events-list'
import { defineTeamMembers } from '@registry/web/team-members'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSearch } from '@registry/web/faq-search'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineNeonRings } from '@registry-pro/web/neon-rings'
import { defineLightRibbons } from '@registry-pro/web/light-ribbons'
import { faqs, footer, menus, schedule, speakers, tickets, themeStyle } from '../template-content/conference'

// Conference: ShaderConf, two days about graphics on the web: a tunnel of neon rings, a countdown, the schedule, flip-card speakers, tickets, searchable FAQs and a sign-off over ribbons of light.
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
  main.dataset.template = 'conference'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroCentered()
  defineCtaCountdown()
  defineEventsList()
  defineTeamMembers()
  definePricingToggle()
  defineFaqSearch()
  defineCtaBanner()
  defineFooterColumns()
  defineNeonRings()
  defineLightRibbons()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'ShaderConf' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Sponsors', '2026'] })
  Object.assign(b0, { cta: 'Get a ticket' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { title: 'Two days about pixels that move' })
  Object.assign(b1, { badge: 'Lisbon · April 22–23, 2027' })
  Object.assign(b1, { subtitle: 'Talks, workshops and an overnight shader jam in a former power station by the river. Every talk streamed free.' })
  Object.assign(b1, { primary: 'Get a ticket' })
  Object.assign(b1, { secondary: 'See the programme' })
  const s1 = document.createElement('us-neon-rings')

  const b2 = document.createElement('us-cta-countdown')
  Object.assign(b2, { title: 'Early-bird tickets end in' })
  Object.assign(b2, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  Object.assign(b2, { subtitle: '€90 off until Friday at midnight, Lisbon time.' })
  Object.assign(b2, { button: 'Get early bird' })
  const b3 = document.createElement('us-events-list')
  Object.assign(b3, { heading: 'Highlights from the programme' })
  Object.assign(b3, { events: schedule })
  Object.assign(b3, { subheading: 'Full schedule with 24 talks and six workshops on the programme page.' })
  const b4 = document.createElement('us-team-members')
  Object.assign(b4, { heading: 'Speakers' })
  Object.assign(b4, { people: speakers })
  Object.assign(b4, { subheading: 'Tap a card to see what they are talking about.' })
  const b5 = document.createElement('us-pricing-toggle')
  Object.assign(b5, { title: 'Tickets' })
  Object.assign(b5, { plans: tickets })
  Object.assign(b5, { subtitle: 'Prices include VAT. Sixty free tickets for underrepresented people in graphics.' })
  Object.assign(b5, { yearly: false })
  const b6 = document.createElement('us-faq-search')
  Object.assign(b6, { title: 'Questions' })
  Object.assign(b6, { items: faqs })
  Object.assign(b6, { subtitle: 'Or ask us on Discord.' })
  const b7 = document.createElement('us-cta-banner')
  Object.assign(b7, { title: 'See you by the river' })
  Object.assign(b7, { subtitle: 'Bring a laptop. Leave with a shader.' })
  Object.assign(b7, { primary: 'Get a ticket' })
  Object.assign(b7, { secondary: 'Sponsor' })
  const s7 = document.createElement('us-light-ribbons')

  const b8 = document.createElement('us-footer-columns')
  Object.assign(b8, { brand: 'ShaderConf' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { tagline: 'Graphics on the web, in Lisbon, every spring.' })
  Object.assign(b8, { legal: '© 2026 ShaderConf Associação.' })
  main.append(section(b0), section(b1, s1, 'neon-rings'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'light-ribbons'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
