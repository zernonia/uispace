// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineProductGrid } from '@registry/web/product-grid'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineFlames } from '@registry-pro/web/flames'
import { defineLanterns } from '@registry/web/lanterns'
import { candles, footer, nav, reviews, story, themeStyle } from '../template-content/candle-shop'

// Candle shop: Hearth, hand-poured candles: a warm dark page that opens on real flames, a shop grid, the story of the wax and the refills, reviews and a footer under drifting lanterns.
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
  main.dataset.template = 'candle-shop'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineProductGrid()
  defineFeaturesAlternating()
  defineReviewsSummary()
  defineFooterNewsletter()
  defineFlames()
  defineLanterns()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Hearth' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'shop' })
  Object.assign(b0, { cta: 'Shop candles' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'Winter orange is back' })
  Object.assign(b1, { title: 'Light something slow' })
  Object.assign(b1, { subtitle: 'Hand-poured rapeseed wax, scents made in Grasse and jars we refill for life. Sixty hours of quiet in every one.' })
  Object.assign(b1, { primary: 'Shop candles' })
  Object.assign(b1, { secondary: 'How refills work' })
  const s1 = document.createElement('us-flames')
  Object.assign(s1, { speed: 0.7 })
  const b2 = document.createElement('us-product-grid')
  Object.assign(b2, { heading: 'The candles' })
  Object.assign(b2, { subheading: 'Poured in Hereford, one batch a day.' })
  Object.assign(b2, { items: candles })
  Object.assign(b2, { currency: 'GBP' })
  const b3 = document.createElement('us-features-alternating')
  Object.assign(b3, { heading: 'Made to burn, then to come back' })
  Object.assign(b3, { items: story })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'Lit in living rooms' })
  const b5 = document.createElement('us-footer-newsletter')
  Object.assign(b5, { brand: 'Hearth' })
  Object.assign(b5, { tagline: 'Candles poured by hand.' })
  Object.assign(b5, { columns: footer })
  Object.assign(b5, { note: 'Hereford, England' })
  Object.assign(b5, { heading: 'Get the monthly drop' })
  Object.assign(b5, { text: 'New components, blocks and the stories behind them. One email a month.' })
  const s5 = document.createElement('us-lanterns')
  Object.assign(s5, { speed: 0.5 })
  main.append(section(b0), section(b1, s1, 'flames'), section(b2), section(b3), section(b4), section(b5, s5, 'lanterns'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
