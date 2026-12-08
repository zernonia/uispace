import { defineBannerAnnouncement } from './components/uiverse/banner-announcement'
import { defineNavbar } from './components/uiverse/navbar'
import { defineHeroRotating } from './components/uiverse/hero-rotating'
import { defineLogosMarquee } from './components/uiverse/logos-marquee'
import { defineFeaturesTabs } from './components/uiverse/features-tabs'
import { defineStatsCards } from './components/uiverse/stats-cards'
import { defineTestimonialsCarousel } from './components/uiverse/testimonials-carousel'
import { definePricingToggle } from './components/uiverse/pricing-toggle'
import { defineFaqSplit } from './components/uiverse/faq-split'
import { defineCtaBanner } from './components/uiverse/cta-banner'
import { defineFooterColumns } from './components/uiverse/footer-columns'
import { faqs, featureTabs, footerColumns, heroWords, logoNames, navLinks, plans, statCards, testimonials } from './content'

// SaaS landing page: A complete product landing page: announcement, hero with a rotating word, logos, features as tabs, stats, testimonials, pricing, FAQ and a closing CTA.
export function mountSaasLandingPage(root: HTMLElement) {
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
  defineHeroRotating()
  const b2 = document.createElement('uv-hero-rotating')
  Object.assign(b2, { title: 'Build interfaces that' })
  Object.assign(b2, { words: heroWords })
  Object.assign(b2, { subtitle: 'Components with real springs and gestures, for React, Vue, Svelte, Solid, Angular and the web.' })
  Object.assign(b2, { secondary: 'Read the docs' })
  defineLogosMarquee()
  const b3 = document.createElement('uv-logos-marquee')
  Object.assign(b3, { heading: 'Trusted by teams shipping every day' })
  Object.assign(b3, { logos: logoNames })
  defineFeaturesTabs()
  const b4 = document.createElement('uv-features-tabs')
  Object.assign(b4, { title: 'One library, every surface' })
  Object.assign(b4, { subtitle: 'Pick a tab or let it play.' })
  Object.assign(b4, { items: featureTabs })
  defineStatsCards()
  const b5 = document.createElement('uv-stats-cards')
  Object.assign(b5, { items: statCards })
  defineTestimonialsCarousel()
  const b6 = document.createElement('uv-testimonials-carousel')
  Object.assign(b6, { heading: 'Loved by people who ship' })
  Object.assign(b6, { items: testimonials })
  definePricingToggle()
  const b7 = document.createElement('uv-pricing-toggle')
  Object.assign(b7, { title: 'Simple pricing' })
  Object.assign(b7, { subtitle: 'Start free. Upgrade when your team grows.' })
  Object.assign(b7, { plans: plans })
  defineFaqSplit()
  const b8 = document.createElement('uv-faq-split')
  Object.assign(b8, { title: 'Questions, answered' })
  Object.assign(b8, { subtitle: 'Can’t find what you need? Write to us and a person will reply.' })
  Object.assign(b8, { items: faqs })
  defineCtaBanner()
  const b9 = document.createElement('uv-cta-banner')
  Object.assign(b9, { title: 'Ship motion you’re proud of' })
  Object.assign(b9, { subtitle: 'Start with the open components today. Upgrade to Pro when you want the WebGL scenes.' })
  Object.assign(b9, { primary: 'Start building' })
  Object.assign(b9, { secondary: 'Talk to us' })
  defineFooterColumns()
  const b10 = document.createElement('uv-footer-columns')
  Object.assign(b10, { brand: 'Acme' })
  Object.assign(b10, { tagline: 'Interfaces that move the way people expect.' })
  Object.assign(b10, { columns: footerColumns })
  Object.assign(b10, { legal: '© 2026 Acme Inc. All rights reserved.' })
  main.append(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10)
  root.append(main)
}
