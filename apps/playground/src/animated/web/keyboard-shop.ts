// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroSplit } from '@registry/web/hero-split'
import { defineProductGrid } from '@registry/web/product-grid'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineCheckoutSummary } from '@registry/web/checkout-summary'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineKeycaps } from '@registry-pro/web/keycaps'
import { defineNeonGrid } from '@registry/web/neon-grid'
import { boards, cart, footer, menus, points, reviews, shipping, versus, themeStyle } from '../template-content/keyboard-shop'

// Keyboard shop: Keystroke, mechanical keyboards: keycaps tumbling behind a split hero, a mega menu, the shop grid, a comparison, reviews and a one-screen checkout, on a neon grid at the end.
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
  main.dataset.template = 'keyboard-shop'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroSplit()
  defineProductGrid()
  defineFeaturesCompare()
  defineReviewsSummary()
  defineCheckoutSummary()
  defineFooterNewsletter()
  defineKeycaps()
  defineNeonGrid()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'keystroke' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Sound tests', 'Build guide'] })
  Object.assign(b0, { cta: 'Shop boards' })
  const b1 = document.createElement('us-hero-split')
  Object.assign(b1, { title: 'Type on something you love' })
  Object.assign(b1, { subtitle: 'Gasket-mounted aluminium boards with hot-swap sockets, thick PBT caps and a sound you will want to record.' })
  Object.assign(b1, { points: points })
  Object.assign(b1, { cta: 'Shop the K65' })
  const s1 = document.createElement('us-keycaps')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-product-grid')
  Object.assign(b2, { heading: 'Boards and parts' })
  Object.assign(b2, { subheading: 'Build it, swap it, make it yours.' })
  Object.assign(b2, { items: boards })
  const b3 = document.createElement('us-features-compare')
  Object.assign(b3, { heading: 'Not your office keyboard' })
  Object.assign(b3, { subheading: 'What changes when it is made to last.' })
  Object.assign(b3, { us: 'Keystroke' })
  Object.assign(b3, { them: 'Typical boards' })
  Object.assign(b3, { rows: versus })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'Typists say' })
  const b5 = document.createElement('us-checkout-summary')
  Object.assign(b5, { lines: cart })
  Object.assign(b5, { deliveries: shipping })
  Object.assign(b5, { currency: 'USD' })
  Object.assign(b5, { tax: 0 })
  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'keystroke' })
  Object.assign(b6, { tagline: 'Keyboards worth the noise.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Built in Portland' })
  Object.assign(b6, { heading: 'Get the monthly drop' })
  Object.assign(b6, { text: 'New components, blocks and the stories behind them. One email a month.' })
  const s6 = document.createElement('us-neon-grid')

  main.append(section(b0), section(b1, s1, 'keycaps'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'neon-grid'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
