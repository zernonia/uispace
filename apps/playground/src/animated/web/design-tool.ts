// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineLogosMarquee } from '@registry/web/logos-marquee'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineIridescentKnot } from '@registry-pro/web/iridescent-knot'
import { defineGradientMesh } from '@registry/web/gradient-mesh'
import { footer, menus, plans, platforms, story, studios, tiles, voices, themeStyle } from '../template-content/design-tool'

// Design tool: Prismatic, design for motion and 3D: an iridescent knot turning behind the hero, studios, a bento, the workflow told as you scroll, designers’ words, plans and a download over a gradient mesh.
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
  main.dataset.template = 'design-tool'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroCentered()
  defineLogosMarquee()
  defineFeaturesBento()
  defineFeaturesScroll()
  defineTestimonialsMarquee()
  definePricingToggle()
  defineCtaDownload()
  defineFooterNewsletter()
  defineIridescentKnot()
  defineGradientMesh()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'Prismatic' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Enterprise'] })
  Object.assign(b0, { cta: 'Start designing' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'New: glass and iridescent materials' })
  Object.assign(b1, { title: 'Design things that move' })
  Object.assign(b1, { subtitle: 'Vectors, 3D and motion on one canvas, with springs instead of keyframes and code your engineers will keep.' })
  Object.assign(b1, { primary: 'Start designing' })
  Object.assign(b1, { secondary: 'Watch the film' })
  const s1 = document.createElement('us-iridescent-knot')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-logos-marquee')
  Object.assign(b2, { heading: 'Studios designing in Prismatic' })
  Object.assign(b2, { logos: studios })
  const b3 = document.createElement('us-features-bento')
  Object.assign(b3, { title: 'Motion is design' })
  Object.assign(b3, { subtitle: 'Everything you need to make it, and nothing to fight.' })
  Object.assign(b3, { items: tiles })
  const b4 = document.createElement('us-features-scroll')
  Object.assign(b4, { heading: 'Idea to shipped' })
  Object.assign(b4, { subheading: 'Scroll through a file.' })
  Object.assign(b4, { items: story })
  const b5 = document.createElement('us-testimonials-marquee')
  Object.assign(b5, { title: 'Designers say' })
  Object.assign(b5, { items: voices })
  const b6 = document.createElement('us-pricing-toggle')
  Object.assign(b6, { title: 'Free to start' })
  Object.assign(b6, { subtitle: 'Viewers are always free.' })
  Object.assign(b6, { plans: plans })
  const b7 = document.createElement('us-cta-download')
  Object.assign(b7, { heading: 'Prismatic for desktop' })
  Object.assign(b7, { subheading: 'Offline files, local fonts and the GPU you paid for.' })
  Object.assign(b7, { app: 'Prismatic' })
  Object.assign(b7, { version: '3.4' })
  Object.assign(b7, { platforms: platforms })
  const s7 = document.createElement('us-gradient-mesh')
  Object.assign(s7, { speed: 0.5 })
  const b8 = document.createElement('us-footer-newsletter')
  Object.assign(b8, { brand: 'Prismatic' })
  Object.assign(b8, { tagline: 'Design things that move.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { note: 'Made in Copenhagen' })
  Object.assign(b8, { heading: 'Get the monthly drop' })
  Object.assign(b8, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'iridescent-knot'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'gradient-mesh'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
