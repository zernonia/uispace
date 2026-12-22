// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroRequest } from '@registry/web/hero-request'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineCaseStudy } from '@registry/web/case-study'
import { defineStatusPage } from '@registry/web/status-page'
import { defineIntegrationsGrid } from '@registry/web/integrations-grid'
import { definePricingSlider } from '@registry/web/pricing-slider'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineFlowLines } from '@registry/web/flow-lines'
import { cases, footer, incidents, included, integrations, menus, reasons, results, samples, services, volume, themeStyle } from '../template-content/api-platform'

// API platform: Relay, one API for WhatsApp, SMS, email and push: a hero where you send a request and watch it fall back from one channel to the next, a customer’s numbers, the public status page, prices on the page and one call to action over flowing lines.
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
  defineHeroRequest()
  defineFeaturesList()
  defineCaseStudy()
  defineStatusPage()
  defineIntegrationsGrid()
  definePricingSlider()
  defineCtaBanner()
  defineFooterColumns()
  defineFlowLines()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'relay' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Status'] })
  Object.assign(b0, { cta: 'Get API keys' })
  const b1 = document.createElement('us-hero-request')
  Object.assign(b1, { heading: 'Send it once. It arrives.' })
  Object.assign(b1, { samples: samples })
  Object.assign(b1, { cases: cases })
  Object.assign(b1, { subheading: 'One endpoint for WhatsApp, SMS, email and push. If one channel can’t reach someone, the next one does.' })
  Object.assign(b1, { primary: 'Get API keys' })
  Object.assign(b1, { secondary: 'Read the docs' })
  Object.assign(b1, { note: '1,000 messages free every month. No card.' })
  Object.assign(b1, { sender: 'Corner Bakery' })
  Object.assign(b1, { message: 'Your order is ready. Show 4829 at the counter.' })
  const b2 = document.createElement('us-features-list')
  Object.assign(b2, { heading: 'The parts you’d rather not build' })
  Object.assign(b2, { items: reasons })
  Object.assign(b2, { subheading: 'Every messaging system ends up needing these. Yours starts with them.' })
  Object.assign(b2, { button: 'Read the quickstart' })
  const b3 = document.createElement('us-case-study')
  Object.assign(b3, { company: 'Parcelwise' })
  Object.assign(b3, { quote: 'We had four vendors and a spreadsheet of which country used which. Moving to Relay took an afternoon, and support stopped hearing about missing codes.' })
  Object.assign(b3, { author: 'Ines Duarte' })
  Object.assign(b3, { metrics: results })
  Object.assign(b3, { byline: 'Staff engineer, Parcelwise' })
  Object.assign(b3, { hue: 260 })
  Object.assign(b3, { link: 'How they moved' })
  const b4 = document.createElement('us-status-page')
  Object.assign(b4, { brand: 'Relay' })
  Object.assign(b4, { components: services })
  Object.assign(b4, { incidents: incidents })
  const b5 = document.createElement('us-integrations-grid')
  Object.assign(b5, { title: 'Already in your stack' })
  Object.assign(b5, { items: integrations })
  Object.assign(b5, { subtitle: 'Or call it from anything that speaks HTTP.' })
  const b6 = document.createElement('us-pricing-slider')
  Object.assign(b6, { title: 'Pay for what arrives' })
  Object.assign(b6, { unit: 'messages a month' })
  Object.assign(b6, { stops: volume })
  Object.assign(b6, { cta: 'Get API keys' })
  Object.assign(b6, { subtitle: 'Every price is on this page. No contracts, no sales call.' })
  Object.assign(b6, { index: 2 })
  Object.assign(b6, { features: included })
  const b7 = document.createElement('us-cta-banner')
  Object.assign(b7, { title: 'Send your first message in five minutes' })
  Object.assign(b7, { subtitle: 'The first thousand every month are free.' })
  Object.assign(b7, { primary: 'Get API keys' })
  Object.assign(b7, { secondary: 'Read the docs' })
  const s7 = document.createElement('us-flow-lines')

  const b8 = document.createElement('us-footer-columns')
  Object.assign(b8, { brand: 'relay' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { tagline: 'Send it once. It arrives.' })
  Object.assign(b8, { legal: '© 2026 Relay Communications, Inc.' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'flow-lines'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
