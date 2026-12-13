// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroSearch } from '@registry/web/hero-search'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { defineFeaturesGrid } from '@registry/web/features-grid'
import { defineTestimonialsGrid } from '@registry/web/testimonials-grid'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineIsometricCity } from '@registry-pro/web/isometric-city'
import { examples, footer, nav, perks, popular, reviews, versus, ways, themeStyle } from '../template-content/city-rentals'

// City rentals: Skyline, homes to rent in fast cities: a search hero over a city whose windows light up, a comparison with agencies, what you get, renters’ words and a contact half, in night-blue and amber.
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
  main.dataset.template = 'city-rentals'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroSearch()
  defineFeaturesCompare()
  defineFeaturesGrid()
  defineTestimonialsGrid()
  defineContactSplit()
  defineFooterColumns()
  defineIsometricCity()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Skyline' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'rent' })
  Object.assign(b0, { cta: 'List a home' })
  const b1 = document.createElement('us-hero-search')
  Object.assign(b1, { heading: 'Find a home in a city you just moved to' })
  Object.assign(b1, { subheading: 'Every home visited by us, a live video tour, no agency fee and keys in a week, in twelve cities.' })
  Object.assign(b1, { examples: examples })
  Object.assign(b1, { popular: popular })
  Object.assign(b1, { button: 'Search homes' })
  const s1 = document.createElement('us-isometric-city')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-features-compare')
  Object.assign(b2, { heading: 'Renting, without the agency' })
  Object.assign(b2, { subheading: 'What changes when the landlord pays the fee.' })
  Object.assign(b2, { us: 'Skyline' })
  Object.assign(b2, { them: 'Agencies' })
  Object.assign(b2, { rows: versus })
  const b3 = document.createElement('us-features-grid')
  Object.assign(b3, { title: 'What you get' })
  Object.assign(b3, { subtitle: 'From the first search to the broken boiler.' })
  Object.assign(b3, { items: perks })
  const b4 = document.createElement('us-testimonials-grid')
  Object.assign(b4, { title: 'People who moved with us' })
  Object.assign(b4, { subtitle: 'From 38 countries to 12 cities.' })
  Object.assign(b4, { items: reviews })
  const b5 = document.createElement('us-contact-split')
  Object.assign(b5, { heading: 'Talk to a local' })
  Object.assign(b5, { subheading: 'Our teams live in the cities they rent in.' })
  Object.assign(b5, { ways: ways })
  Object.assign(b5, { city: 'Lisbon' })
  Object.assign(b5, { topics: ['Renting', 'Landlords', 'Press', 'Other'] })
  const b6 = document.createElement('us-footer-columns')
  Object.assign(b6, { brand: 'Skyline' })
  Object.assign(b6, { tagline: 'Homes to rent in cities that move fast.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { legal: '© 2026 Skyline Homes BV' })
  main.append(section(b0), section(b1, s1, 'isometric-city'), section(b2), section(b3), section(b4), section(b5), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
