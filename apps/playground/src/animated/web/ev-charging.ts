// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroApp } from '@registry/web/hero-app'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineFeaturesCompare } from '@registry/web/features-compare'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { definePlasmaBall } from '@registry-pro/web/plasma-ball'
import { defineLiquidChrome } from '@registry-pro/web/liquid-chrome'
import { footer, numbers, plans, platforms, screens, story, versus, themeStyle } from '../template-content/ev-charging'

// EV charging: Volta, fast charging along the motorways: an app hero on a crackling plasma ball, numbers, the trip told as you scroll, a comparison, plans and a download over liquid chrome.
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
  main.dataset.template = 'ev-charging'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroApp()
  defineStatsCounters()
  defineFeaturesScroll()
  defineFeaturesCompare()
  definePricingToggle()
  defineCtaDownload()
  defineFooterNewsletter()
  definePlasmaBall()
  defineLiquidChrome()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Volta' })
  Object.assign(b0, { links: [{ id: 'charge', label: 'Charge' }, { id: 'hubs', label: 'Hubs' }, { id: 'fleet', label: 'Fleet' }] })
  Object.assign(b0, { value: 'charge' })
  Object.assign(b0, { cta: 'Get the app' })
  const b1 = document.createElement('us-hero-app')
  Object.assign(b1, { heading: 'Eighty percent before your coffee' })
  Object.assign(b1, { subheading: '350 kW chargers every forty miles on the motorway, with roofs, toilets and plug-and-charge. They work, 99.4% of the time.' })
  Object.assign(b1, { screens: screens })
  Object.assign(b1, { rating: '4.8 from 22,000 drivers' })
  const s1 = document.createElement('us-plasma-ball')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-stats-counters')
  Object.assign(b2, { heading: 'The network today' })
  Object.assign(b2, { subtitle: 'Live from 412 hubs.' })
  Object.assign(b2, { items: numbers })
  const b3 = document.createElement('us-features-scroll')
  Object.assign(b3, { heading: 'Plan, plug, go' })
  Object.assign(b3, { subheading: 'Scroll through a trip to Edinburgh.' })
  Object.assign(b3, { items: story })
  const b4 = document.createElement('us-features-compare')
  Object.assign(b4, { heading: 'Charging that just works' })
  Object.assign(b4, { subheading: 'Volta against the average public network.' })
  Object.assign(b4, { us: 'Volta' })
  Object.assign(b4, { them: 'Others' })
  Object.assign(b4, { rows: versus })
  const b5 = document.createElement('us-pricing-toggle')
  Object.assign(b5, { title: 'Pay as you go, or save' })
  Object.assign(b5, { subtitle: 'Membership pays for itself in two charges.' })
  Object.assign(b5, { plans: plans })
  const b6 = document.createElement('us-cta-download')
  Object.assign(b6, { heading: 'Your car, recognised at the bay' })
  Object.assign(b6, { subheading: 'Set up plug and charge once; never tap a screen again.' })
  Object.assign(b6, { app: 'Volta' })
  Object.assign(b6, { version: '4.6' })
  Object.assign(b6, { platforms: platforms })
  const s6 = document.createElement('us-liquid-chrome')
  Object.assign(s6, { speed: 0.5 })
  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Volta' })
  Object.assign(b7, { tagline: 'Fast charging that works.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Powered by wind and sun' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'plasma-ball'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'liquid-chrome'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
