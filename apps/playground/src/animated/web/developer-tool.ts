// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroTerminal } from '@registry/web/hero-terminal'
import { defineLogosMarquee } from '@registry/web/logos-marquee'
import { defineFeaturesSteps } from '@registry/web/features-steps'
import { defineBentoProduct } from '@registry/web/bento-product'
import { defineIntegrationsGrid } from '@registry/web/integrations-grid'
import { definePricingSlider } from '@registry/web/pricing-slider'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { bento, footer, included, integrations, minutes, nav, steps, teams, testimonials, themeStyle } from '../template-content/developer-tool'

// Developer tool: Kiln, preview deployments for every pull request: a dark, lime-accented page with a terminal hero, three steps, a bento of build stats and a live CLI, integrations and usage pricing.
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
  main.dataset.template = 'developer-tool'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroTerminal()
  defineLogosMarquee()
  defineFeaturesSteps()
  defineBentoProduct()
  defineIntegrationsGrid()
  definePricingSlider()
  defineTestimonialsMarquee()
  defineCtaEmail()
  defineFooterColumns()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'kiln' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'docs' })
  Object.assign(b0, { cta: 'Deploy a preview' })
  const b1 = document.createElement('us-hero-terminal')
  Object.assign(b1, { title: 'A preview for every pull request, in 400ms' })
  Object.assign(b1, { command: 'npx kiln init' })
  Object.assign(b1, { output: 'Ready in 412ms. pr-482.kiln.dev' })
  Object.assign(b1, { badge: 'v2 · database branching is here' })
  Object.assign(b1, { subtitle: 'Kiln boots your branch with its own URL, its own database and real seed data, then tears it down when you merge.' })
  Object.assign(b1, { primary: 'Read the quickstart' })
  const b2 = document.createElement('us-logos-marquee')
  Object.assign(b2, { logos: teams })
  Object.assign(b2, { heading: 'Shipping previews at' })
  const b3 = document.createElement('us-features-steps')
  Object.assign(b3, { title: 'Three commands. Then you forget it exists.' })
  Object.assign(b3, { items: steps })
  Object.assign(b3, { subtitle: 'No YAML, no dashboards to babysit.' })
  const b4 = document.createElement('us-bento-product')
  Object.assign(b4, { title: 'Fast because it remembers' })
  Object.assign(b4, { cards: bento })
  Object.assign(b4, { eyebrow: 'Under the hood' })
  Object.assign(b4, { subtitle: 'Every build warms the cache for the next one.' })
  const b5 = document.createElement('us-integrations-grid')
  Object.assign(b5, { title: 'Plugs into the stack you have' })
  Object.assign(b5, { items: integrations })
  Object.assign(b5, { subtitle: 'Git hosts, databases, issue trackers and the tools that test it all.' })
  const b6 = document.createElement('us-pricing-slider')
  Object.assign(b6, { title: 'Pay for build minutes, nothing else' })
  Object.assign(b6, { unit: 'build minutes a month' })
  Object.assign(b6, { stops: minutes })
  Object.assign(b6, { cta: 'Deploy a preview' })
  Object.assign(b6, { subtitle: 'Previews, seats and database branches are unlimited on every plan.' })
  Object.assign(b6, { index: 2 })
  Object.assign(b6, { features: included })
  const b7 = document.createElement('us-testimonials-marquee')
  Object.assign(b7, { title: 'Reviewers click links now' })
  Object.assign(b7, { items: testimonials })
  const b8 = document.createElement('us-cta-email')
  Object.assign(b8, { title: 'Get the changelog, monthly' })
  Object.assign(b8, { subtitle: 'What shipped, what broke and what we learned. No marketing.' })
  Object.assign(b8, { placeholder: 'you@company.dev' })
  Object.assign(b8, { button: 'Subscribe' })
  const b9 = document.createElement('us-footer-columns')
  Object.assign(b9, { brand: 'kiln' })
  Object.assign(b9, { columns: footer })
  Object.assign(b9, { tagline: 'Preview deployments for every pull request.' })
  Object.assign(b9, { legal: '© 2026 Kiln Systems, Inc.' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7), section(b8), section(b9))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
