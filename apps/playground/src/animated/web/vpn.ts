// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { defineStatsCards } from '@registry/web/stats-cards'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineWarpTunnel } from '@registry-pro/web/warp-tunnel'
import { defineNeonGrid } from '@registry-pro/web/neon-grid'
import { cards, faqs, footer, menus, plans, platforms, versus, themeStyle } from '../template-content/vpn'

// VPN: Warpline, a fast private VPN: a warp tunnel behind the hero, a comparison, live numbers, plans, answers and a download over a neon grid.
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
  main.dataset.template = 'vpn'
  main.dataset.uvScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroCentered()
  defineFeaturesCompare()
  defineStatsCards()
  definePricingToggle()
  defineFaqSplit()
  defineCtaDownload()
  defineFooterColumns()
  defineWarpTunnel()
  defineNeonGrid()
  const b0 = document.createElement('uv-navbar-mega')
  Object.assign(b0, { brand: 'Warpline' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Servers'] })
  Object.assign(b0, { cta: 'Get Warpline' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'Audited no-logs, December 2026' })
  Object.assign(b1, { title: 'Private, at the speed of your line' })
  Object.assign(b1, { subtitle: 'WireGuard on our own network in 94 countries. You keep 97% of your speed and we keep nothing at all.' })
  Object.assign(b1, { primary: 'Get Warpline' })
  Object.assign(b1, { secondary: 'Read the audit' })
  const s1 = document.createElement('uv-warp-tunnel')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('uv-features-compare')
  Object.assign(b2, { heading: 'Faster, and checked' })
  Object.assign(b2, { subheading: 'Warpline against the average big-name VPN.' })
  Object.assign(b2, { us: 'Warpline' })
  Object.assign(b2, { them: 'Typical VPN' })
  Object.assign(b2, { rows: versus })
  const b3 = document.createElement('uv-stats-cards')
  Object.assign(b3, { items: cards })
  Object.assign(b3, { heading: 'Right now on the network' })
  const b4 = document.createElement('uv-pricing-toggle')
  Object.assign(b4, { title: 'Free, or everything' })
  Object.assign(b4, { subtitle: 'Thirty-day refund, no questions.' })
  Object.assign(b4, { plans: plans })
  const b5 = document.createElement('uv-faq-split')
  Object.assign(b5, { title: 'Privacy questions' })
  Object.assign(b5, { subtitle: 'Our transparency report has the rest.' })
  Object.assign(b5, { items: faqs })
  const b6 = document.createElement('uv-cta-download')
  Object.assign(b6, { heading: 'Every device, one account' })
  Object.assign(b6, { subheading: 'Ten devices on Plus. Open-source apps on every platform.' })
  Object.assign(b6, { app: 'Warpline' })
  Object.assign(b6, { version: '6.2' })
  Object.assign(b6, { platforms: platforms })
  const s6 = document.createElement('uv-neon-grid')

  const b7 = document.createElement('uv-footer-columns')
  Object.assign(b7, { brand: 'Warpline' })
  Object.assign(b7, { tagline: 'Private, at full speed.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { legal: '© 2026 Warpline AG, Zürich' })
  main.append(section(b0), section(b1, s1, 'warp-tunnel'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'neon-grid'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
