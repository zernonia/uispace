// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroAnswer } from '@registry/web/hero-answer'
import { defineLogosMarquee } from '@registry/web/logos-marquee'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSearch } from '@registry/web/faq-search'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineGalaxy } from '@registry/web/galaxy'
import { defineNebula } from '@registry/web/nebula'
import { bento, faqs, footer, labs, menus, plans, questions, steps, versus, voices, themeStyle } from '../template-content/ai-agent'

// AI research agent: Lumen, an AI that reads 400 sources and cites every sentence: a hero that answers a question in front of you, each number opening its source, on a drifting galaxy; then the method step by step, a comparison, plans and a sign-off on a nebula.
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
  defineHeroAnswer()
  defineLogosMarquee()
  defineFeaturesScroll()
  defineFeaturesBento()
  defineFeaturesCompare()
  defineTestimonialsMarquee()
  definePricingToggle()
  defineFaqSearch()
  defineCtaBanner()
  defineFooterNewsletter()
  defineGalaxy()
  defineNebula()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'Lumen' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Research'] })
  Object.assign(b0, { cta: 'Start free' })
  const b1 = document.createElement('us-hero-answer')
  Object.assign(b1, { heading: 'Research that cites its sources' })
  Object.assign(b1, { questions: questions })
  Object.assign(b1, { subheading: 'Lumen reads four hundred papers and filings, argues with itself, and links every sentence to the line it came from.' })
  Object.assign(b1, { primary: 'Start free' })
  Object.assign(b1, { note: 'Five reports a month, no card.' })
  Object.assign(b1, { questionsLabel: 'Try a question' })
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
  const b9 = document.createElement('us-cta-banner')
  Object.assign(b9, { title: 'Bring the question you’ve been putting off' })
  Object.assign(b9, { subtitle: 'Nine minutes from now you’ll have two pages, and every line will hold.' })
  Object.assign(b9, { primary: 'Start free' })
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
