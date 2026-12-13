// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineBannerAnnouncement } from '@registry/web/banner-announcement'
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineCtaCountdown } from '@registry/web/cta-countdown'
import { defineFeaturesShowcase } from '@registry/web/features-showcase'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { defineFaqSearch } from '@registry/web/faq-search'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { details, faqs, footer, nav, screens, testimonials, themeStyle } from '../template-content/product-launch'

// Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, with a countdown, screens of the new app sliding in, the details in alternating rows, voices from the beta and searchable FAQs.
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
  main.dataset.template = 'product-launch'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineBannerAnnouncement()
  defineNavbar()
  defineHeroCentered()
  defineCtaCountdown()
  defineFeaturesShowcase()
  defineFeaturesAlternating()
  defineTestimonialsMarquee()
  defineFaqSearch()
  defineFooterColumns()
  const b0 = document.createElement('us-banner-announcement')
  Object.assign(b0, { tag: 'Beta' })
  Object.assign(b0, { text: '12,000 people have tried Halo 2.0 early. Join the last beta cohort this week.' })
  Object.assign(b0, { link: 'Join the beta' })
  const b1 = document.createElement('us-navbar')
  Object.assign(b1, { brand: 'Halo' })
  Object.assign(b1, { links: nav })
  Object.assign(b1, { value: 'whats-new' })
  Object.assign(b1, { cta: 'Get notified' })
  const b2 = document.createElement('us-hero-centered')
  Object.assign(b2, { badge: 'Halo 2.0 · rebuilt from scratch' })
  Object.assign(b2, { title: 'A calendar that protects your time' })
  Object.assign(b2, { subtitle: 'Halo 2.0 moves meetings around your focus, finds times across time zones and hands you a three-line brief every morning.' })
  Object.assign(b2, { primary: 'Get notified at launch' })
  Object.assign(b2, { secondary: 'Watch the film' })
  const b3 = document.createElement('us-cta-countdown')
  Object.assign(b3, { title: 'Halo 2.0 is almost here' })
  Object.assign(b3, { subtitle: 'Free for everyone on Halo 1. We’ll email you the minute it’s live, and never again unless you ask.' })
  Object.assign(b3, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  const b4 = document.createElement('us-features-showcase')
  Object.assign(b4, { eyebrow: 'What’s new' })
  Object.assign(b4, { title: 'Three things your calendar never did' })
  Object.assign(b4, { subtitle: 'Pick one, or let it play.' })
  Object.assign(b4, { items: screens })
  Object.assign(b4, { interval: 5000 })
  const b5 = document.createElement('us-features-alternating')
  Object.assign(b5, { heading: 'And it gets out of the way' })
  Object.assign(b5, { items: details })
  const b6 = document.createElement('us-testimonials-marquee')
  Object.assign(b6, { title: 'From the beta' })
  Object.assign(b6, { items: testimonials })
  const b7 = document.createElement('us-faq-search')
  Object.assign(b7, { title: 'Questions about 2.0' })
  Object.assign(b7, { subtitle: 'Search, or ask us on launch day.' })
  Object.assign(b7, { items: faqs })
  const b8 = document.createElement('us-footer-columns')
  Object.assign(b8, { brand: 'Halo' })
  Object.assign(b8, { tagline: 'The calendar that protects your time.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { legal: '© 2026 Halo Calendar Co.' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
