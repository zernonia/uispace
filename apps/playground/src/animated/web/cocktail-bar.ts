// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineEventsList } from '@registry/web/events-list'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineLavaLamp } from '@registry-pro/web/lava-lamp'
import { defineNeonSign } from '@registry-pro/web/neon-sign'
import { footer, menu, nav, nights, reviews, ways, themeStyle } from '../template-content/cocktail-bar'

// Cocktail bar: Lava Lounge, a 1970s cocktail bar: lava lamps glowing behind the hero, drinks and the room, nights to book, reviews and a contact half under a buzzing neon sign.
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
  main.dataset.template = 'cocktail-bar'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesAlternating()
  defineEventsList()
  defineReviewsSummary()
  defineContactSplit()
  defineFooterColumns()
  defineLavaLamp()
  defineNeonSign()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Lava Lounge' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'drinks' })
  Object.assign(b0, { cta: 'Book a booth' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'Open Wednesday to Sunday from 5' })
  Object.assign(b1, { title: 'Pour one out for 1976' })
  Object.assign(b1, { subtitle: 'Seventies cocktails, fondue and sixty lava lamps in a basement on Mill Hill. Records only; nobody takes requests.' })
  Object.assign(b1, { primary: 'Book a booth' })
  Object.assign(b1, { secondary: 'See the drinks' })
  const s1 = document.createElement('us-lava-lamp')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { heading: 'Drinks and the room' })
  Object.assign(b2, { items: menu })
  const b3 = document.createElement('us-events-list')
  Object.assign(b3, { heading: 'Nights' })
  Object.assign(b3, { subheading: 'Booths go fast on Thursdays.' })
  Object.assign(b3, { events: nights })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'Overheard at the bar' })
  const b5 = document.createElement('us-contact-split')
  Object.assign(b5, { heading: 'Book a booth' })
  Object.assign(b5, { subheading: 'Parties up to twelve; for more, ask about the back bar.' })
  Object.assign(b5, { ways: ways })
  Object.assign(b5, { city: 'Leeds' })
  Object.assign(b5, { topics: ['A booth', 'A party', 'A class', 'Something else'] })
  const s5 = document.createElement('us-neon-sign')
  Object.assign(s5, { text: 'OPEN' })
  Object.assign(s5, { speed: 0.6 })
  const b6 = document.createElement('us-footer-columns')
  Object.assign(b6, { brand: 'Lava Lounge' })
  Object.assign(b6, { tagline: 'Cocktails like it is 1976.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { legal: '© 2026 Lava Lounge Ltd. Please drink responsibly.' })
  main.append(section(b0), section(b1, s1, 'lava-lamp'), section(b2), section(b3), section(b4), section(b5, s5, 'neon-sign'), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
