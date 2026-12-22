// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroSplit } from '@registry/web/hero-split'
import { defineProductGrid } from '@registry/web/product-grid'
import { defineProductDetail } from '@registry/web/product-detail'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineCheckoutSummary } from '@registry/web/checkout-summary'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineGlassCubes } from '@registry-pro/web/glass-cubes'
import { bag, details, footer, menus, points, reviews, shades, shipping, shoes, themeStyle } from '../template-content/sneaker-shop'

// Online shop: Stride, running shoes: a bright shop with glass cubes tumbling behind the hero, a mega menu, a filterable grid with quick add, a full product page, reviews and a one-screen checkout.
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
  main.dataset.template = 'sneaker-shop'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroSplit()
  defineProductGrid()
  defineProductDetail()
  defineReviewsSummary()
  defineCheckoutSummary()
  defineFooterNewsletter()
  defineGlassCubes()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'Stride' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Run club', 'Stories'] })
  Object.assign(b0, { cta: 'Find your shoe' })
  const b1 = document.createElement('us-hero-split')
  Object.assign(b1, { title: 'Run further, feel less of it' })
  Object.assign(b1, { subtitle: 'The Glide 4 is lighter, softer and made from recycled bottles. Try it for 60 days; send it back if it is not right.' })
  Object.assign(b1, { points: points })
  Object.assign(b1, { cta: 'Shop the Glide 4' })
  const s1 = document.createElement('us-glass-cubes')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-product-grid')
  Object.assign(b2, { heading: 'New this season' })
  Object.assign(b2, { subheading: 'Road, trail, race and recovery.' })
  Object.assign(b2, { items: shoes })
  const b3 = document.createElement('us-product-detail')
  Object.assign(b3, { name: 'Stride Glide 4' })
  Object.assign(b3, { price: 140 })
  Object.assign(b3, { description: 'A light daily trainer with a springy foam that lasts 800 km, and an upper knitted from 12 recycled bottles.' })
  Object.assign(b3, { colors: shades })
  Object.assign(b3, { sizes: ['6', '7', '8', '9', '10', '11', '12'] })
  Object.assign(b3, { details: details })
  Object.assign(b3, { rating: 4.8 })
  Object.assign(b3, { reviews: 1284 })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'Runner reviews' })
  const b5 = document.createElement('us-checkout-summary')
  Object.assign(b5, { lines: bag })
  Object.assign(b5, { deliveries: shipping })
  Object.assign(b5, { currency: 'GBP' })
  Object.assign(b5, { tax: 0 })
  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'Stride' })
  Object.assign(b6, { tagline: 'Shoes for the long way round.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Made in Manchester' })
  Object.assign(b6, { heading: 'Get the monthly drop' })
  Object.assign(b6, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'glass-cubes'), section(b2), section(b3), section(b4), section(b5), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
