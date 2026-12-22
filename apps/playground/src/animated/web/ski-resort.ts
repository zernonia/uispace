// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineEventsList } from '@registry/web/events-list'
import { definePricingCompare } from '@registry/web/pricing-compare'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineSnowGlobe } from '@registry-pro/web/snow-globe'
import { compare, footer, lessons, menus, reviews, slopes, tiers, ways, themeStyle } from '../template-content/ski-resort'

// Ski resort: Whitepeak, a family-run ski resort: snow swirling in a globe behind the hero, the mountain and the school, lessons with places left, passes compared, reviews and a contact half.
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
  main.dataset.template = 'ski-resort'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroCentered()
  defineFeaturesAlternating()
  defineEventsList()
  definePricingCompare()
  defineReviewsSummary()
  defineContactSplit()
  defineFooterNewsletter()
  defineSnowGlobe()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'Whitepeak' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Snow report', 'Passes'] })
  Object.assign(b0, { cta: 'Book your week' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: '142 cm on top · all lifts open' })
  Object.assign(b1, { title: 'A mountain with room to ski' })
  Object.assign(b1, { subtitle: 'Sixty-four kilometres, capped lift passes and a ski school where most kids ski the blue by Friday.' })
  Object.assign(b1, { primary: 'Book your week' })
  Object.assign(b1, { secondary: 'Today’s snow report' })
  const s1 = document.createElement('us-snow-globe')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { heading: 'The mountain and the school' })
  Object.assign(b2, { items: slopes })
  const b3 = document.createElement('us-events-list')
  Object.assign(b3, { heading: 'Lessons with space' })
  Object.assign(b3, { subheading: 'Groups of six, the same instructor all week.' })
  Object.assign(b3, { events: lessons })
  const b4 = document.createElement('us-pricing-compare')
  Object.assign(b4, { title: 'Lift passes' })
  Object.assign(b4, { plans: tiers })
  Object.assign(b4, { rows: compare })
  const b5 = document.createElement('us-reviews-summary')
  Object.assign(b5, { reviews: reviews })
  Object.assign(b5, { heading: 'Families say' })
  const b6 = document.createElement('us-contact-split')
  Object.assign(b6, { heading: 'Plan your week' })
  Object.assign(b6, { subheading: 'We help with lessons, hire and where to stay.' })
  Object.assign(b6, { ways: ways })
  Object.assign(b6, { city: 'Tyrol' })
  Object.assign(b6, { topics: ['A week', 'Ski school', 'Groups', 'Something else'] })
  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Whitepeak' })
  Object.assign(b7, { tagline: 'A mountain with room to ski.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Tyrol, Austria' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'snow-globe'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
