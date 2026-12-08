import { defineBannerAnnouncement } from './components/uiverse/banner-announcement'
import { defineNavbar } from './components/uiverse/navbar'
import { defineHeroCentered } from './components/uiverse/hero-centered'
import { defineCtaCountdown } from './components/uiverse/cta-countdown'
import { defineFeaturesAlternating } from './components/uiverse/features-alternating'
import { defineTestimonialsMarquee } from './components/uiverse/testimonials-marquee'
import { defineFaqSearch } from './components/uiverse/faq-search'
import { defineFooterColumns } from './components/uiverse/footer-columns'
import { faqs, featureRows, footerColumns, navLinks, testimonials } from './content'

// Product launch: A launch page that counts down: announcement bar, centred hero, countdown, features in alternating rows, a testimonial marquee and searchable FAQs.
export function mountProductLaunchPage(root: HTMLElement) {
  const main = document.createElement('main')
  defineBannerAnnouncement()
  const b0 = document.createElement('uv-banner-announcement')
  Object.assign(b0, { tag: 'New' })
  Object.assign(b0, { text: 'Twenty new blocks just landed, from pricing sliders to cookie notices.' })
  Object.assign(b0, { link: 'See what’s new' })
  defineNavbar()
  const b1 = document.createElement('uv-navbar')
  Object.assign(b1, { brand: 'Acme' })
  Object.assign(b1, { links: navLinks })
  Object.assign(b1, { value: 'product' })
  Object.assign(b1, { cta: 'Get started' })
  defineHeroCentered()
  const b2 = document.createElement('uv-hero-centered')
  Object.assign(b2, { badge: '50 Pro shaders are here' })
  Object.assign(b2, { title: 'Motion that feels native, in every framework' })
  Object.assign(b2, { subtitle: 'One behaviour core and generated adapters for React, Vue, Svelte, Solid, Angular and Web Components.' })
  Object.assign(b2, { primary: 'Browse components' })
  Object.assign(b2, { secondary: 'Read the docs' })
  defineCtaCountdown()
  const b3 = document.createElement('uv-cta-countdown')
  Object.assign(b3, { title: 'uiverse Pro 2.0 launches soon' })
  Object.assign(b3, { subtitle: 'Forty new WebGL scenes and a block builder. Get a reminder when it’s out.' })
  Object.assign(b3, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  defineFeaturesAlternating()
  const b4 = document.createElement('uv-features-alternating')
  Object.assign(b4, { heading: 'Built for the details' })
  Object.assign(b4, { items: featureRows })
  defineTestimonialsMarquee()
  const b5 = document.createElement('uv-testimonials-marquee')
  Object.assign(b5, { title: 'Loved by people who ship' })
  Object.assign(b5, { items: testimonials })
  defineFaqSearch()
  const b6 = document.createElement('uv-faq-search')
  Object.assign(b6, { title: 'How can we help?' })
  Object.assign(b6, { subtitle: 'Search the questions people ask most.' })
  Object.assign(b6, { items: faqs })
  defineFooterColumns()
  const b7 = document.createElement('uv-footer-columns')
  Object.assign(b7, { brand: 'Acme' })
  Object.assign(b7, { tagline: 'Interfaces that move the way people expect.' })
  Object.assign(b7, { columns: footerColumns })
  Object.assign(b7, { legal: '© 2026 Acme Inc. All rights reserved.' })
  main.append(b0, b1, b2, b3, b4, b5, b6, b7)
  root.append(main)
}
