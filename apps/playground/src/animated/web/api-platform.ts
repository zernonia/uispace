// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroSearch } from '@registry/web/hero-search'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineIntegrationsGrid } from '@registry/web/integrations-grid'
import { defineStatusPage } from '@registry/web/status-page'
import { definePricingSlider } from '@registry/web/pricing-slider'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineFlowLines } from '@registry/web/flow-lines'
import { defineConstellation } from '@registry/web/constellation'
import { examples, footer, incidents, included, integrations, menus, popular, reasons, services, volume, themeStyle } from '../template-content/api-platform'

// API platform: Relay, one API for SMS, WhatsApp, email and push: a search-first developer hero over flowing lines, a mega menu, reasons that open on hover, integrations, the live status page and volume pricing over a constellation.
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
  main.dataset.template = 'api-platform'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroSearch()
  defineFeaturesList()
  defineIntegrationsGrid()
  defineStatusPage()
  definePricingSlider()
  defineFooterColumns()
  defineFlowLines()
  defineConstellation()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'relay' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Status'] })
  Object.assign(b0, { cta: 'Get API keys' })
  const b1 = document.createElement('us-hero-search')
  Object.assign(b1, { heading: 'Every channel, one API' })
  Object.assign(b1, { subheading: 'Send SMS, WhatsApp, email and push from one endpoint, with fallbacks, retries and webhooks you can trust. Search the docs to start.' })
  Object.assign(b1, { examples: examples })
  Object.assign(b1, { popular: popular })
  Object.assign(b1, { button: 'Search docs' })
  const s1 = document.createElement('us-flow-lines')

  const b2 = document.createElement('us-features-list')
  Object.assign(b2, { heading: 'Boring in the best way' })
  Object.assign(b2, { subheading: 'The parts of messaging you should not have to build.' })
  Object.assign(b2, { eyebrow: 'Why Relay' })
  Object.assign(b2, { items: reasons })
  Object.assign(b2, { button: 'Read the quickstart' })
  const b3 = document.createElement('us-integrations-grid')
  Object.assign(b3, { title: 'Connects to your stack' })
  Object.assign(b3, { subtitle: 'Or call us from anywhere with HTTP.' })
  Object.assign(b3, { items: integrations })
  const b4 = document.createElement('us-status-page')
  Object.assign(b4, { brand: 'Relay' })
  Object.assign(b4, { components: services })
  Object.assign(b4, { incidents: incidents })
  const b5 = document.createElement('us-pricing-slider')
  Object.assign(b5, { title: 'Pay per message, on the page' })
  Object.assign(b5, { subtitle: 'Volume pricing for every channel. No contracts.' })
  Object.assign(b5, { unit: 'messages a month' })
  Object.assign(b5, { stops: volume })
  Object.assign(b5, { index: 2 })
  Object.assign(b5, { features: included })
  Object.assign(b5, { cta: 'Get API keys' })
  const s5 = document.createElement('us-constellation')
  Object.assign(s5, { speed: 0.5 })
  const b6 = document.createElement('us-footer-columns')
  Object.assign(b6, { brand: 'relay' })
  Object.assign(b6, { tagline: 'Every channel, one API.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { legal: '© 2026 Relay Communications, Inc.' })
  main.append(section(b0), section(b1, s1, 'flow-lines'), section(b2), section(b3), section(b4), section(b5, s5, 'constellation'), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
