// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroWaitlist } from '@registry/web/hero-waitlist'
import { defineLogosMarquee } from '@registry/web/logos-marquee'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSearch } from '@registry/web/faq-search'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineGalaxy } from '@registry/web/galaxy'
import { defineNebula } from '@registry/web/nebula'
import { bento, faqs, footer, labs, menus, plans, platforms, steps, versus, voices, themeStyle } from '../template-content/ai-agent'

// AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a deep violet page on a drifting galaxy, a mega menu, a waitlist hero, the method told as you scroll, a bento, a comparison and a download on a nebula.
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
  main.dataset.template = 'ai-agent'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroWaitlist()
  defineLogosMarquee()
  defineFeaturesScroll()
  defineFeaturesBento()
  defineFeaturesCompare()
  defineTestimonialsMarquee()
  definePricingToggle()
  defineFaqSearch()
  defineCtaDownload()
  defineFooterNewsletter()
  defineGalaxy()
  defineNebula()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'Lumen' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Research'] })
  Object.assign(b0, { cta: 'Try Lumen' })
  const b1 = document.createElement('us-hero-waitlist')
  Object.assign(b1, { heading: 'Research that cites its sources' })
  Object.assign(b1, { subheading: 'Ask a real question. Lumen reads four hundred papers, filings and pages, argues with itself, and hands you two pages where every sentence links to its source.' })
  Object.assign(b1, { badge: 'Lumen 2 is in private beta' })
  Object.assign(b1, { count: 18412 })
  Object.assign(b1, { avatars: ['HI', 'AO', 'JH', 'LF', 'MC'] })
  Object.assign(b1, { button: 'Join the beta' })
  const s1 = document.createElement('us-galaxy')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-logos-marquee')
  Object.assign(b2, { logos: labs })
  Object.assign(b2, { heading: 'Used by research teams at' })
  const b3 = document.createElement('us-features-scroll')
  Object.assign(b3, { heading: 'From question to cited brief' })
  Object.assign(b3, { items: steps })
  Object.assign(b3, { subheading: 'Scroll through what happens in the nine minutes after you hit enter.' })
  const b4 = document.createElement('us-features-bento')
  Object.assign(b4, { title: 'Built for people who check' })
  Object.assign(b4, { items: bento })
  Object.assign(b4, { subtitle: 'The numbers our users quote back to us.' })
  const b5 = document.createElement('us-features-compare')
  Object.assign(b5, { heading: 'Not another chatbot' })
  Object.assign(b5, { rows: versus })
  Object.assign(b5, { subheading: 'What changes when an AI has to show its work.' })
  Object.assign(b5, { us: 'Lumen' })
  Object.assign(b5, { them: 'Chat assistants' })
  const b6 = document.createElement('us-testimonials-marquee')
  Object.assign(b6, { title: 'People who click the citations' })
  Object.assign(b6, { items: voices })
  const b7 = document.createElement('us-pricing-toggle')
  Object.assign(b7, { title: 'Start free, research forever' })
  Object.assign(b7, { plans: plans })
  Object.assign(b7, { subtitle: 'Five reports a month on us. Upgrade when Lumen becomes part of the job.' })
  const b8 = document.createElement('us-faq-search')
  Object.assign(b8, { title: 'Before you ask Lumen' })
  Object.assign(b8, { items: faqs })
  Object.assign(b8, { subtitle: 'Ask us these first.' })
  const b9 = document.createElement('us-cta-download')
  Object.assign(b9, { heading: 'Lumen on your desktop' })
  Object.assign(b9, { platforms: platforms })
  Object.assign(b9, { subheading: 'Run it on files that never leave your laptop: contracts, lab notebooks, board packs.' })
  Object.assign(b9, { app: 'Lumen' })
  Object.assign(b9, { version: '2.0 beta' })
  const s9 = document.createElement('us-nebula')

  const b10 = document.createElement('us-footer-newsletter')
  Object.assign(b10, { brand: 'Lumen' })
  Object.assign(b10, { columns: footer })
  Object.assign(b10, { tagline: 'Research that cites its sources.' })
  Object.assign(b10, { note: 'Made in Edinburgh' })
  Object.assign(b10, { heading: 'The monthly reading list' })
  Object.assign(b10, { text: 'Ten papers our users could not stop citing. One email a month.' })
  Object.assign(b10, { placeholder: 'you@lab.org' })
  main.append(section(b0), section(b1, s1, 'galaxy'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7), section(b8), section(b9, s9, 'nebula'), section(b10))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
