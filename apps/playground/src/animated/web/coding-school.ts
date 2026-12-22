// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroRotating } from '@registry/web/hero-rotating'
import { defineFeaturesTabs } from '@registry/web/features-tabs'
import { defineResourceLibrary } from '@registry/web/resource-library'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSearch } from '@registry/web/faq-search'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineJuliaFractal } from '@registry-pro/web/julia-fractal'
import { defineTruchet } from '@registry-pro/web/truchet'
import { courses, faqs, footer, library, nav, plans, voices, words, themeStyle } from '../template-content/coding-school'

// Online school: Fractal School, courses in creative coding: an endlessly morphing Julia set behind a rotating word, courses in tabs, a library, students, plans, searchable answers and a banner on Truchet tiles.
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
  main.dataset.template = 'coding-school'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroRotating()
  defineFeaturesTabs()
  defineResourceLibrary()
  defineTestimonialsMarquee()
  definePricingToggle()
  defineFaqSearch()
  defineCtaBanner()
  defineFooterNewsletter()
  defineJuliaFractal()
  defineTruchet()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'fractal.school' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'courses' })
  Object.assign(b0, { cta: 'Enrol' })
  const b1 = document.createElement('us-hero-rotating')
  Object.assign(b1, { title: 'Learn to make' })
  Object.assign(b1, { words: words })
  Object.assign(b1, { subtitle: 'Online courses in creative coding, taught by artists who ship. Start with a gradient; finish with a world.' })
  Object.assign(b1, { secondary: 'Free library' })
  Object.assign(b1, { primary: 'See the courses' })
  const s1 = document.createElement('us-julia-fractal')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-features-tabs')
  Object.assign(b2, { title: 'Courses' })
  Object.assign(b2, { subtitle: 'Pick one or take them all.' })
  Object.assign(b2, { items: courses })
  const b3 = document.createElement('us-resource-library')
  Object.assign(b3, { heading: 'Free library' })
  Object.assign(b3, { subheading: 'Guides, videos and starter repos.' })
  Object.assign(b3, { resources: library })
  const b4 = document.createElement('us-testimonials-marquee')
  Object.assign(b4, { title: 'Students' })
  Object.assign(b4, { items: voices })
  const b5 = document.createElement('us-pricing-toggle')
  Object.assign(b5, { title: 'Start free' })
  Object.assign(b5, { subtitle: 'Pay when you want the courses.' })
  Object.assign(b5, { plans: plans })
  const b6 = document.createElement('us-faq-search')
  Object.assign(b6, { title: 'Questions' })
  Object.assign(b6, { subtitle: 'Search, or ask in Discord.' })
  Object.assign(b6, { items: faqs })
  const b7 = document.createElement('us-cta-banner')
  Object.assign(b7, { title: 'Your first shader is ten minutes away' })
  Object.assign(b7, { subtitle: 'Open the editor; no sign-up needed.' })
  Object.assign(b7, { primary: 'Start lesson one' })
  Object.assign(b7, { secondary: 'See the gallery' })
  const s7 = document.createElement('us-truchet')
  Object.assign(s7, { speed: 0.5 })
  const b8 = document.createElement('us-footer-newsletter')
  Object.assign(b8, { brand: 'fractal.school' })
  Object.assign(b8, { tagline: 'Creative coding, taught well.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { note: 'Taught from Berlin' })
  Object.assign(b8, { heading: 'Get the monthly drop' })
  Object.assign(b8, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'julia-fractal'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'truchet'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
