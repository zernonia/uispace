// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroRotating } from '@registry/web/hero-rotating'
import { defineCaseStudy } from '@registry/web/case-study'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineTeamMembers } from '@registry/web/team-members'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineInkSmoke } from '@registry-pro/web/ink-smoke'
import { defineKaleidoscope } from '@registry-pro/web/kaleidoscope'
import { footer, nav, people, results, services, voices, ways, words, themeStyle } from '../template-content/creative-agency'

// Creative agency: Monograph, a four-person agency: black and red, ink smoke under a rotating headline, a case study whose numbers count up, services in a bento, flip-card people, voices and a contact half over a kaleidoscope.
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
  main.dataset.template = 'creative-agency'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroRotating()
  defineCaseStudy()
  defineFeaturesBento()
  defineTeamMembers()
  defineTestimonialsMarquee()
  defineContactSplit()
  defineFooterColumns()
  defineInkSmoke()
  defineKaleidoscope()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Monograph' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'work' })
  Object.assign(b0, { cta: 'Start a project' })
  const b1 = document.createElement('us-hero-rotating')
  Object.assign(b1, { title: 'We make' })
  Object.assign(b1, { words: words })
  Object.assign(b1, { subtitle: 'Monograph is a four-person studio in Porto. We name, draw, animate and launch things for people who care how they look.' })
  Object.assign(b1, { primary: 'See the work' })
  Object.assign(b1, { secondary: 'Studio' })
  const s1 = document.createElement('us-ink-smoke')

  const b2 = document.createElement('us-case-study')
  Object.assign(b2, { company: 'Halcyon Audio' })
  Object.assign(b2, { quote: 'They named us, drew us and launched us in six weeks. The motion is what people share; pre-orders did the rest.' })
  Object.assign(b2, { author: 'Clara Voss' })
  Object.assign(b2, { metrics: results })
  Object.assign(b2, { byline: 'Founder, Halcyon Audio' })
  Object.assign(b2, { hue: 25 })
  const b3 = document.createElement('us-features-bento')
  Object.assign(b3, { title: 'What we do' })
  Object.assign(b3, { items: services })
  Object.assign(b3, { subtitle: 'Four things, done properly.' })
  const b4 = document.createElement('us-team-members')
  Object.assign(b4, { heading: 'The studio' })
  Object.assign(b4, { people: people })
  Object.assign(b4, { subheading: 'Four people. You meet all of us.' })
  const b5 = document.createElement('us-testimonials-marquee')
  Object.assign(b5, { title: 'Said about us' })
  Object.assign(b5, { items: voices })
  const b6 = document.createElement('us-contact-split')
  Object.assign(b6, { heading: 'Tell us about it' })
  Object.assign(b6, { ways: ways })
  Object.assign(b6, { subheading: 'A paragraph is enough. We reply to every message.' })
  Object.assign(b6, { topics: ['Brand', 'Website', 'Motion', 'Launch'] })
  Object.assign(b6, { city: 'Porto' })
  const s6 = document.createElement('us-kaleidoscope')
  Object.assign(s6, { speed: 0.4 })
  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'Monograph' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { tagline: 'Brands, motion and launches.' })
  Object.assign(b7, { legal: '© 2026 Monograph Studio Lda.' })
  main.append(section(b0), section(b1, s1, 'ink-smoke'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'kaleidoscope'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
