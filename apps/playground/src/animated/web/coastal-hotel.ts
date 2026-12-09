// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineEventsList } from '@registry/web/events-list'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineLighthouse } from '@registry-pro/web/lighthouse'
import { defineWaveLines } from '@registry-pro/web/wave-lines'
import { footer, nav, reviews, rooms, stays, ways, themeStyle } from '../template-content/coastal-hotel'

// Boutique hotel: Beacon House, six rooms by a working lighthouse: the beam sweeping behind the hero, the rooms and the kitchen, stays to book, guest reviews, a contact half and waves drawn under the footer.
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
  main.dataset.template = 'coastal-hotel'
  main.dataset.uvScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesAlternating()
  defineEventsList()
  defineReviewsSummary()
  defineContactSplit()
  defineFooterNewsletter()
  defineLighthouse()
  defineWaveLines()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Beacon House' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'rooms' })
  Object.assign(b0, { cta: 'Book a stay' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'Storm season, from £180 a night' })
  Object.assign(b1, { title: 'Sleep where the keepers slept' })
  Object.assign(b1, { subtitle: 'Six rooms in the old keepers’ cottages, a hundred metres from a working lighthouse at the end of Cornwall.' })
  Object.assign(b1, { primary: 'Book a stay' })
  Object.assign(b1, { secondary: 'See the rooms' })
  const s1 = document.createElement('uv-lighthouse')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('uv-features-alternating')
  Object.assign(b2, { heading: 'Rooms and the long table' })
  Object.assign(b2, { items: rooms })
  const b3 = document.createElement('uv-events-list')
  Object.assign(b3, { heading: 'Stays to book' })
  Object.assign(b3, { subheading: 'Small, seasonal and slightly wild.' })
  Object.assign(b3, { events: stays })
  const b4 = document.createElement('uv-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'From the guest book' })
  const b5 = document.createElement('uv-contact-split')
  Object.assign(b5, { heading: 'Ask us anything' })
  Object.assign(b5, { subheading: 'Dogs, dietary needs, the road in: we reply the same day.' })
  Object.assign(b5, { ways: ways })
  Object.assign(b5, { city: 'Penwith' })
  Object.assign(b5, { topics: ['A stay', 'Dinner', 'Exclusive hire', 'Something else'] })
  const b6 = document.createElement('uv-footer-newsletter')
  Object.assign(b6, { brand: 'Beacon House' })
  Object.assign(b6, { tagline: 'Six rooms by the light.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Penwith Point, Cornwall' })
  const s6 = document.createElement('uv-wave-lines')

  main.append(section(b0), section(b1, s1, 'lighthouse'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'wave-lines'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
