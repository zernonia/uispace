// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineProductGrid } from '@registry/web/product-grid'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineEventsList } from '@registry/web/events-list'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineGodRays } from '@registry-pro/web/god-rays'
import { defineCaustics } from '@registry-pro/web/caustics'
import { coffees, cuppings, footer, nav, reviews, story, themeStyle } from '../template-content/coffee-roaster'

// Coffee roaster: Ember & Bean, a small roaster: warm cream and espresso brown, light pouring through the hero, the story in two rows, a coffee shop grid, reviews, cuppings to book and a footer with caustics like light through a glass.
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
  main.dataset.template = 'coffee-roaster'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesAlternating()
  defineProductGrid()
  defineReviewsSummary()
  defineEventsList()
  defineFooterNewsletter()
  defineGodRays()
  defineCaustics()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Ember & Bean' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'shop' })
  Object.assign(b0, { cta: 'Subscribe' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'New crop: Huila, Colombia' })
  Object.assign(b1, { title: 'Roasted on Tuesday, in your cup by Thursday' })
  Object.assign(b1, { subtitle: 'Seven farms we visit every harvest, roasted in small batches on a 1962 Probat in Bristol.' })
  Object.assign(b1, { primary: 'Shop coffee' })
  Object.assign(b1, { secondary: 'Start a subscription' })
  const s1 = document.createElement('us-god-rays')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { heading: 'From farm to Thursday' })
  Object.assign(b2, { items: story })
  const b3 = document.createElement('us-product-grid')
  Object.assign(b3, { heading: 'The shop' })
  Object.assign(b3, { subheading: 'Whole bean or ground for your brewer.' })
  Object.assign(b3, { items: coffees })
  Object.assign(b3, { currency: 'GBP' })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'From our cups to yours' })
  const b5 = document.createElement('us-events-list')
  Object.assign(b5, { heading: 'Come and taste' })
  Object.assign(b5, { subheading: 'Cuppings and classes at the roastery.' })
  Object.assign(b5, { events: cuppings })
  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'Ember & Bean' })
  Object.assign(b6, { tagline: 'Small-batch coffee from Bristol.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Roasting since 2014' })
  Object.assign(b6, { heading: 'Get the monthly drop' })
  Object.assign(b6, { text: 'New components, blocks and the stories behind them. One email a month.' })
  const s6 = document.createElement('us-caustics')
  Object.assign(s6, { speed: 0.5 })
  main.append(section(b0), section(b1, s1, 'god-rays'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'caustics'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
