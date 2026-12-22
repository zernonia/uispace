// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineBlogFeatured } from '@registry/web/blog-featured'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineTestimonialsCarousel } from '@registry/web/testimonials-carousel'
import { definePricingSingle } from '@registry/web/pricing-single'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineHalftone } from '@registry/web/halftone'
import { footer, nav, perks, stories, words, themeStyle } from '../template-content/print-magazine'

// Print magazine: Inkwell, a printed quarterly about cities: a paper-white page with a moving halftone behind the hero, stories with a cover feature, why subscribe, readers’ words and one plan.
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
  main.dataset.template = 'print-magazine'
  main.dataset.usScheme = 'light'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineBlogFeatured()
  defineFeaturesBento()
  defineTestimonialsCarousel()
  definePricingSingle()
  defineFooterNewsletter()
  defineHalftone()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Inkwell' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'issues' })
  Object.assign(b0, { cta: 'Subscribe' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { title: 'Cities, told by the people awake in them' })
  Object.assign(b1, { badge: 'Issue 24: Night shifts' })
  Object.assign(b1, { subtitle: 'A printed quarterly of long stories, photographs and drawings. One hundred and ninety-six pages, no adverts.' })
  Object.assign(b1, { primary: 'Subscribe' })
  Object.assign(b1, { secondary: 'Read a story' })
  const s1 = document.createElement('us-halftone')
  Object.assign(s1, { color: 'oklch(0.86 0.05 15)' })
  const b2 = document.createElement('us-blog-featured')
  Object.assign(b2, { heading: 'From the latest issue' })
  Object.assign(b2, { posts: stories })
  Object.assign(b2, { subheading: 'Three of the twelve stories.' })
  const b3 = document.createElement('us-features-bento')
  Object.assign(b3, { title: 'Why print' })
  Object.assign(b3, { items: perks })
  Object.assign(b3, { subtitle: 'Because some things deserve paper.' })
  const b4 = document.createElement('us-testimonials-carousel')
  Object.assign(b4, { items: words })
  Object.assign(b4, { heading: 'Readers' })
  const b5 = document.createElement('us-pricing-single')
  Object.assign(b5, { plan: 'A year of Inkwell' })
  Object.assign(b5, { monthly: 6 })
  Object.assign(b5, { yearly: 5 })
  Object.assign(b5, { features: ['4 printed issues', 'Back issues online', 'Reader nights', 'Free worldwide delivery'] })
  Object.assign(b5, { text: 'Four issues, every back issue online and a seat at reader nights. Delivered anywhere.' })
  Object.assign(b5, { minSeats: 1 })
  Object.assign(b5, { unit: 'subscription' })
  Object.assign(b5, { cta: 'Subscribe' })
  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'Inkwell' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { tagline: 'Cities, in print.' })
  Object.assign(b6, { note: 'Printed in Verona' })
  Object.assign(b6, { heading: 'One story, on us' })
  Object.assign(b6, { text: 'A piece from the archive on the first Sunday of the month.' })
  Object.assign(b6, { placeholder: 'you@example.com' })
  main.append(section(b0), section(b1, s1, 'halftone'), section(b2), section(b3), section(b4), section(b5), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
