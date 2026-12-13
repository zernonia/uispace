// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroSplit } from '@registry/web/hero-split'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineProductDetail } from '@registry/web/product-detail'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineFerrofluid } from '@registry-pro/web/ferrofluid'
import { defineMetaballs } from '@registry-pro/web/metaballs'
import { details, faqs, footer, menus, points, reviews, shades, tiles, themeStyle } from '../template-content/audio-hardware'

// Hardware product: Ferro, a speaker with a magnetic-fluid driver: a dark page whose hero sits beside living ferrofluid, a bento of measured numbers, the product page, reviews, answers and a sign-up over drifting metaballs.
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
  main.dataset.template = 'audio-hardware'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroSplit()
  defineFeaturesBento()
  defineProductDetail()
  defineReviewsSummary()
  defineFaqSplit()
  defineCtaEmail()
  defineFooterColumns()
  defineFerrofluid()
  defineMetaballs()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'Ferro' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Reviews', 'Support'] })
  Object.assign(b0, { cta: 'Buy Ferro One' })
  const b1 = document.createElement('us-hero-split')
  Object.assign(b1, { title: 'Bass you can see moving' })
  Object.assign(b1, { subtitle: 'Ferro One uses a drop of magnetic fluid instead of rubber, so the driver moves further and stops cleaner. It is the deepest sound we have heard from a bookshelf.' })
  Object.assign(b1, { points: points })
  Object.assign(b1, { cta: 'Buy Ferro One' })
  const s1 = document.createElement('us-ferrofluid')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-features-bento')
  Object.assign(b2, { title: 'Measured, then published' })
  Object.assign(b2, { subtitle: 'The numbers our lab and an independent one agree on.' })
  Object.assign(b2, { items: tiles })
  const b3 = document.createElement('us-product-detail')
  Object.assign(b3, { name: 'Ferro One' })
  Object.assign(b3, { price: 890 })
  Object.assign(b3, { description: 'A powered bookshelf speaker with a ferrofluid-damped driver, room tuning and every input you need.' })
  Object.assign(b3, { colors: shades })
  Object.assign(b3, { sizes: ['Single', 'Pair'] })
  Object.assign(b3, { details: details })
  Object.assign(b3, { rating: 4.9 })
  Object.assign(b3, { reviews: 642 })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'From people who listen closely' })
  const b5 = document.createElement('us-faq-split')
  Object.assign(b5, { title: 'How it works' })
  Object.assign(b5, { subtitle: 'Or book an hour in a listening room.' })
  Object.assign(b5, { items: faqs })
  const b6 = document.createElement('us-cta-email')
  Object.assign(b6, { title: 'Engineering notes, when we have them' })
  Object.assign(b6, { subtitle: 'How the driver works, what we measured and what we got wrong.' })
  Object.assign(b6, { placeholder: 'you@email.com' })
  Object.assign(b6, { button: 'Subscribe' })
  const s6 = document.createElement('us-metaballs')

  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'Ferro' })
  Object.assign(b7, { tagline: 'Speakers with a magnetic heart.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { legal: '© 2026 Ferro Audio GmbH' })
  main.append(section(b0), section(b1, s1, 'ferrofluid'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'metaballs'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
