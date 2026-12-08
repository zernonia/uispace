import { defineNavbar } from './components/uiverse/navbar'
import { defineHeroTerminal } from './components/uiverse/hero-terminal'
import { defineFeaturesSteps } from './components/uiverse/features-steps'
import { defineFeaturesBento } from './components/uiverse/features-bento'
import { defineIntegrationsGrid } from './components/uiverse/integrations-grid'
import { definePricingSlider } from './components/uiverse/pricing-slider'
import { defineTestimonialsGrid } from './components/uiverse/testimonials-grid'
import { defineCtaEmail } from './components/uiverse/cta-email'
import { defineFooterColumns } from './components/uiverse/footer-columns'
import { bentoTiles, footerColumns, howSteps, integrations, navLinks, priceStops, reviews, sliderFeatures } from './content'

// Developer tool: For a CLI, SDK or API: a terminal hero, how it works in three steps, a bento of features, integrations, usage pricing, a wall of reviews and an email CTA.
export function mountDeveloperToolPage(root: HTMLElement) {
  const main = document.createElement('main')
  defineNavbar()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Acme' })
  Object.assign(b0, { links: navLinks })
  Object.assign(b0, { value: 'product' })
  Object.assign(b0, { cta: 'Get started' })
  defineHeroTerminal()
  const b1 = document.createElement('uv-hero-terminal')
  Object.assign(b1, { badge: 'v1.0 is out' })
  Object.assign(b1, { title: 'Motion-first components for every framework' })
  Object.assign(b1, { subtitle: 'One install, six frameworks. Springs, gestures and physics that feel the same everywhere.' })
  Object.assign(b1, { command: 'npx uiverse add pricing-toggle' })
  defineFeaturesSteps()
  const b2 = document.createElement('uv-features-steps')
  Object.assign(b2, { title: 'From install to shipped in three steps' })
  Object.assign(b2, { subtitle: 'No config files, no build plugins.' })
  Object.assign(b2, { items: howSteps })
  defineFeaturesBento()
  const b3 = document.createElement('uv-features-bento')
  Object.assign(b3, { title: 'Built for the details' })
  Object.assign(b3, { subtitle: 'The parts of a UI kit you usually have to write yourself.' })
  Object.assign(b3, { items: bentoTiles })
  defineIntegrationsGrid()
  const b4 = document.createElement('uv-integrations-grid')
  Object.assign(b4, { title: 'Works with your stack' })
  Object.assign(b4, { subtitle: 'Connect the tools your team already uses.' })
  Object.assign(b4, { items: integrations })
  definePricingSlider()
  const b5 = document.createElement('uv-pricing-slider')
  Object.assign(b5, { title: 'Pay for what you use' })
  Object.assign(b5, { subtitle: 'Every feature on every plan. The price follows your traffic.' })
  Object.assign(b5, { unit: 'monthly active users' })
  Object.assign(b5, { stops: priceStops })
  Object.assign(b5, { index: 2 })
  Object.assign(b5, { features: sliderFeatures })
  defineTestimonialsGrid()
  const b6 = document.createElement('uv-testimonials-grid')
  Object.assign(b6, { title: 'What people say' })
  Object.assign(b6, { subtitle: 'Reviews from teams using uiverse in production.' })
  Object.assign(b6, { items: reviews })
  defineCtaEmail()
  const b7 = document.createElement('uv-cta-email')
  Object.assign(b7, { title: 'Be first to try uiverse Pro' })
  Object.assign(b7, { subtitle: 'New WebGL scenes and blocks every month. No spam, unsubscribe any time.' })
  defineFooterColumns()
  const b8 = document.createElement('uv-footer-columns')
  Object.assign(b8, { brand: 'Acme' })
  Object.assign(b8, { tagline: 'Interfaces that move the way people expect.' })
  Object.assign(b8, { columns: footerColumns })
  Object.assign(b8, { legal: '© 2026 Acme Inc. All rights reserved.' })
  main.append(b0, b1, b2, b3, b4, b5, b6, b7, b8)
  root.append(main)
}
