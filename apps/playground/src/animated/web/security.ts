// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroTerminal } from '@registry/web/hero-terminal'
import { defineLogosMarquee } from '@registry/web/logos-marquee'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { defineBentoProduct } from '@registry/web/bento-product'
import { defineStatusPage } from '@registry/web/status-page'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineCodeRain } from '@registry-pro/web/code-rain'
import { defineHexGrid } from '@registry-pro/web/hex-grid'
import { bento, footer, incidents, nav, plans, services, teams, versus, themeStyle } from '../template-content/security'

// Security platform: Bastion, runtime security: green on black, code raining behind a terminal hero, a comparison, a live product bento, the public status page and plans, signed off over a glowing hex grid.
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
  main.dataset.template = 'security'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroTerminal()
  defineLogosMarquee()
  defineFeaturesCompare()
  defineBentoProduct()
  defineStatusPage()
  definePricingToggle()
  defineCtaEmail()
  defineFooterColumns()
  defineCodeRain()
  defineHexGrid()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'bastion' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'platform' })
  Object.assign(b0, { cta: 'Protect an app' })
  const b1 = document.createElement('us-hero-terminal')
  Object.assign(b1, { badge: 'New: leaked-key rotation' })
  Object.assign(b1, { title: 'Stops the attack, not just the alert' })
  Object.assign(b1, { subtitle: 'Bastion runs beside your services and blocks injection, SSRF and leaked keys as they happen, with under a millisecond of overhead.' })
  Object.assign(b1, { command: 'curl -fsSL bastion.sh | sh' })
  Object.assign(b1, { output: 'Ready. Import the component and press save.' })
  Object.assign(b1, { primary: 'Read the docs' })
  const s1 = document.createElement('us-code-rain')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-logos-marquee')
  Object.assign(b2, { heading: 'Protecting production at' })
  Object.assign(b2, { logos: teams })
  const b3 = document.createElement('us-features-compare')
  Object.assign(b3, { heading: 'Scanners tell you. Bastion stops it.' })
  Object.assign(b3, { subheading: 'Runtime protection against the tools you already have.' })
  Object.assign(b3, { us: 'Bastion' })
  Object.assign(b3, { them: 'Scanners' })
  Object.assign(b3, { rows: versus })
  const b4 = document.createElement('us-bento-product')
  Object.assign(b4, { eyebrow: 'Inside the console' })
  Object.assign(b4, { title: 'Quiet until it matters' })
  Object.assign(b4, { cards: bento })
  Object.assign(b4, { subtitle: 'Everything Bastion did today, on one screen.' })
  const b5 = document.createElement('us-status-page')
  Object.assign(b5, { brand: 'Bastion' })
  Object.assign(b5, { components: services })
  Object.assign(b5, { incidents: incidents })
  const b6 = document.createElement('us-pricing-toggle')
  Object.assign(b6, { title: 'Priced by services, not requests' })
  Object.assign(b6, { subtitle: 'Free for your first five. No overage fees.' })
  Object.assign(b6, { plans: plans })
  const b7 = document.createElement('us-cta-email')
  Object.assign(b7, { title: 'Security notes, monthly' })
  Object.assign(b7, { subtitle: 'What attackers tried this month, and what stopped them.' })
  Object.assign(b7, { placeholder: 'you@company.dev' })
  Object.assign(b7, { button: 'Subscribe' })
  const s7 = document.createElement('us-hex-grid')

  const b8 = document.createElement('us-footer-columns')
  Object.assign(b8, { brand: 'bastion' })
  Object.assign(b8, { tagline: 'Runtime security for cloud apps.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { legal: '© 2026 Bastion Security, Inc. SOC 2 Type II.' })
  main.append(section(b0), section(b1, s1, 'code-rain'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'hex-grid'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
