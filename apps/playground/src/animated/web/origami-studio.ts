// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineProductGrid } from '@registry/web/product-grid'
import { defineFeaturesSteps } from '@registry/web/features-steps'
import { defineResourceLibrary } from '@registry/web/resource-library'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineOrigamiCrane } from '@registry-pro/web/origami-crane'
import { defineParticleMorph } from '@registry-pro/web/particle-morph'
import { footer, how, kits, nav, tutorials, voices, themeStyle } from '../template-content/origami-studio'

// Craft shop: Fold, paper and lessons for origami: a crane folding itself behind the hero, the kits, three steps, a tutorial library, customers’ words and a sign-up over paper particles that change shape.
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
  main.dataset.template = 'origami-studio'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineProductGrid()
  defineFeaturesSteps()
  defineResourceLibrary()
  defineTestimonialsMarquee()
  defineCtaEmail()
  defineFooterNewsletter()
  defineOrigamiCrane()
  defineParticleMorph()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Fold' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'shop' })
  Object.assign(b0, { cta: 'Shop kits' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'New: modular stars kit' })
  Object.assign(b1, { title: 'One square of paper, a thousand things' })
  Object.assign(b1, { subtitle: 'Japanese washi, kits cut to size and slow videos that show every crease. Your first crane takes twelve minutes.' })
  Object.assign(b1, { primary: 'Shop kits' })
  Object.assign(b1, { secondary: 'Fold a crane now' })
  const s1 = document.createElement('us-origami-crane')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-product-grid')
  Object.assign(b2, { heading: 'Kits and paper' })
  Object.assign(b2, { subheading: 'Everything cut, printed and ready.' })
  Object.assign(b2, { items: kits })
  Object.assign(b2, { currency: 'GBP' })
  const b3 = document.createElement('us-features-steps')
  Object.assign(b3, { title: 'How it works' })
  Object.assign(b3, { subtitle: 'Calm, slow, and very satisfying.' })
  Object.assign(b3, { items: how })
  const b4 = document.createElement('us-resource-library')
  Object.assign(b4, { heading: 'Learn to fold' })
  Object.assign(b4, { subheading: 'Free videos, guides and printable diagrams.' })
  Object.assign(b4, { resources: tutorials })
  const b5 = document.createElement('us-testimonials-marquee')
  Object.assign(b5, { title: 'Folders say' })
  Object.assign(b5, { items: voices })
  const b6 = document.createElement('us-cta-email')
  Object.assign(b6, { title: 'A new model every Sunday' })
  Object.assign(b6, { subtitle: 'One diagram, one video, ten quiet minutes.' })
  Object.assign(b6, { placeholder: 'you@email.com' })
  Object.assign(b6, { button: 'Send me folds' })
  const s6 = document.createElement('us-particle-morph')
  Object.assign(s6, { speed: 0.5 })
  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Fold' })
  Object.assign(b7, { tagline: 'Paper, kits and lessons.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Folded in Bath' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'origami-crane'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'particle-morph'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
