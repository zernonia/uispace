// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineEventsList } from '@registry/web/events-list'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineToriiDusk } from '@registry-pro/web/torii-dusk'
import { defineSakura } from '@registry/web/sakura'
import { days, departures, footer, nav, reviews, ways, themeStyle } from '../template-content/japan-travel'

// Travel journeys: Kumo, small-group journeys through Japan: a serif page that opens on a torii gate at dusk, days told in alternating rows, departures with seats left, reviews, a contact half with a map and cherry blossom falling behind the footer.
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
  main.dataset.template = 'japan-travel'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesAlternating()
  defineEventsList()
  defineReviewsSummary()
  defineContactSplit()
  defineFooterNewsletter()
  defineToriiDusk()
  defineSakura()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Kumo' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'journeys' })
  Object.assign(b0, { cta: 'Plan a journey' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'Spring 2027 departures open' })
  Object.assign(b1, { title: 'Japan, slowly, with people who live there' })
  Object.assign(b1, { subtitle: 'Ten travellers, two guides, no coaches. Temples at dawn, the old post road on foot and nights in family-run ryokan.' })
  Object.assign(b1, { primary: 'See journeys' })
  Object.assign(b1, { secondary: 'Read the journal' })
  const s1 = document.createElement('us-torii-dusk')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { heading: 'A few of the days' })
  Object.assign(b2, { items: days })
  const b3 = document.createElement('us-events-list')
  Object.assign(b3, { heading: 'Departures' })
  Object.assign(b3, { subheading: 'Small groups, so seats go. Private trips any time.' })
  Object.assign(b3, { events: departures })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'From our travellers' })
  const b5 = document.createElement('us-contact-split')
  Object.assign(b5, { heading: 'Plan with a guide' })
  Object.assign(b5, { subheading: 'Tell us when and what you love. A guide in Kyoto writes back within a day.' })
  Object.assign(b5, { ways: ways })
  Object.assign(b5, { city: 'Kyoto' })
  Object.assign(b5, { topics: ['A journey', 'Private trip', 'Press', 'Other'] })
  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'Kumo' })
  Object.assign(b6, { tagline: 'Japan, slowly.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Kyoto and London' })
  Object.assign(b6, { heading: 'Get the monthly drop' })
  Object.assign(b6, { text: 'New components, blocks and the stories behind them. One email a month.' })
  const s6 = document.createElement('us-sakura')

  main.append(section(b0), section(b1, s1, 'torii-dusk'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'sakura'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
