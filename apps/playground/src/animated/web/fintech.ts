// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroSplit } from '@registry/web/hero-split'
import { defineLogosCycle } from '@registry/web/logos-cycle'
import { defineStatsCards } from '@registry/web/stats-cards'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineCaseStudy } from '@registry/web/case-study'
import { definePricingSlider } from '@registry/web/pricing-slider'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineSilk } from '@registry/web/silk'
import { defineFlowLines } from '@registry/web/flow-lines'
import { cards, clients, faqs, footer, included, nav, points, results, tiles, volume, themeStyle } from '../template-content/fintech'

// Fintech platform: Ledgerline, payouts for marketplaces: a teal page with a split hero on drifting silk, live volume cards, a bento, a customer story that counts its results, usage pricing and a sign-up over flowing lines.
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
  main.dataset.template = 'fintech'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroSplit()
  defineLogosCycle()
  defineStatsCards()
  defineFeaturesBento()
  defineCaseStudy()
  definePricingSlider()
  defineFaqSplit()
  defineCtaEmail()
  defineFooterColumns()
  defineSilk()
  defineFlowLines()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Ledgerline' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'product' })
  Object.assign(b0, { cta: 'Get API keys' })
  const b1 = document.createElement('us-hero-split')
  Object.assign(b1, { title: 'Pay every seller, in every currency, on time' })
  Object.assign(b1, { subtitle: 'Ledgerline is the payout and ledger layer for marketplaces. Two API calls, and your sellers are paid the same day.' })
  Object.assign(b1, { points: points })
  Object.assign(b1, { cta: 'Start in sandbox' })
  const s1 = document.createElement('us-silk')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-logos-cycle')
  Object.assign(b2, { logos: clients })
  Object.assign(b2, { heading: 'Moving money for' })
  const b3 = document.createElement('us-stats-cards')
  Object.assign(b3, { items: cards })
  Object.assign(b3, { heading: 'This month on Ledgerline' })
  const b4 = document.createElement('us-features-bento')
  Object.assign(b4, { title: 'Everything between checkout and payout' })
  Object.assign(b4, { items: tiles })
  Object.assign(b4, { subtitle: 'Onboarding, ledger, payouts and the reports finance asks for.' })
  const b5 = document.createElement('us-case-study')
  Object.assign(b5, { company: 'Stallholder' })
  Object.assign(b5, { quote: 'We moved forty thousand sellers to Ledgerline in a week. Payout tickets dropped by two thirds, and finance closes the month in a day.' })
  Object.assign(b5, { author: 'Nadia Rahman' })
  Object.assign(b5, { metrics: results })
  Object.assign(b5, { byline: 'CFO, Stallholder' })
  Object.assign(b5, { hue: 175 })
  const b6 = document.createElement('us-pricing-slider')
  Object.assign(b6, { title: 'One price, by volume' })
  Object.assign(b6, { unit: 'dollars a month' })
  Object.assign(b6, { stops: volume })
  Object.assign(b6, { cta: 'Start in sandbox' })
  Object.assign(b6, { subtitle: 'No per-payout fees on local rails. No minimums.' })
  Object.assign(b6, { index: 2 })
  Object.assign(b6, { features: included })
  const b7 = document.createElement('us-faq-split')
  Object.assign(b7, { title: 'The questions finance asks' })
  Object.assign(b7, { items: faqs })
  Object.assign(b7, { subtitle: 'Or email compliance@ledgerline.com.' })
  const b8 = document.createElement('us-cta-email')
  Object.assign(b8, { title: 'Get sandbox keys today' })
  Object.assign(b8, { subtitle: 'Production access usually takes four days.' })
  Object.assign(b8, { placeholder: 'you@marketplace.com' })
  Object.assign(b8, { button: 'Get keys' })
  const s8 = document.createElement('us-flow-lines')

  const b9 = document.createElement('us-footer-columns')
  Object.assign(b9, { brand: 'Ledgerline' })
  Object.assign(b9, { columns: footer })
  Object.assign(b9, { tagline: 'Payouts and ledgers for marketplaces.' })
  Object.assign(b9, { legal: '© 2026 Ledgerline Ltd. Sample company.' })
  main.append(section(b0), section(b1, s1, 'silk'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7), section(b8, s8, 'flow-lines'), section(b9))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
