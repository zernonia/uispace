// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroApp } from '@registry/web/hero-app'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineDashboardActivity } from '@registry/web/dashboard-activity'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { definePlasma } from '@registry-pro/web/plasma'
import { defineRippleRings } from '@registry/web/ripple-rings'
import { coach, feed, footer, incoming, numbers, plans, platforms, screens, themeStyle } from '../template-content/fitness-app'

// Fitness app: Pulse, strength training that adapts: red on black, the app hero on a plasma storm, numbers that count up, coaching told as you scroll, a live feed of PRs, plans and a download over spreading rings.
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
  main.dataset.template = 'fitness-app'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroApp()
  defineStatsCounters()
  defineFeaturesScroll()
  defineDashboardActivity()
  definePricingToggle()
  defineCtaDownload()
  defineFooterNewsletter()
  definePlasma()
  defineRippleRings()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'PULSE' })
  Object.assign(b0, { links: [{ id: 'train', label: 'Train' }, { id: 'science', label: 'Science' }, { id: 'pricing', label: 'Pricing' }] })
  Object.assign(b0, { value: 'train' })
  Object.assign(b0, { cta: 'Start training' })
  const b1 = document.createElement('us-hero-app')
  Object.assign(b1, { heading: 'Get stronger without guessing' })
  Object.assign(b1, { subheading: 'Pulse writes your programme, checks your form with the camera and tells you when to push and when to rest.' })
  Object.assign(b1, { screens: screens })
  Object.assign(b1, { rating: '4.9 from 58,000 lifters' })
  const s1 = document.createElement('us-plasma')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-stats-counters')
  Object.assign(b2, { heading: 'Lifted with Pulse' })
  Object.assign(b2, { subtitle: 'Since launch in 2024.' })
  Object.assign(b2, { items: numbers })
  const b3 = document.createElement('us-features-scroll')
  Object.assign(b3, { heading: 'A coach in your pocket' })
  Object.assign(b3, { subheading: 'Scroll through a training week.' })
  Object.assign(b3, { items: coach })
  const b4 = document.createElement('us-dashboard-activity')
  Object.assign(b4, { items: feed })
  Object.assign(b4, { incoming: incoming })
  Object.assign(b4, { heading: 'Happening now in Pulse' })
  const b5 = document.createElement('us-pricing-toggle')
  Object.assign(b5, { title: 'Train free, or with a coach' })
  Object.assign(b5, { subtitle: 'Pulse Coach is free for 14 days.' })
  Object.assign(b5, { plans: plans })
  const b6 = document.createElement('us-cta-download')
  Object.assign(b6, { heading: 'Your first programme is ready' })
  Object.assign(b6, { subheading: 'Answer four questions; Pulse does the rest.' })
  Object.assign(b6, { app: 'Pulse' })
  Object.assign(b6, { version: '4.0' })
  Object.assign(b6, { platforms: platforms })
  const s6 = document.createElement('us-ripple-rings')

  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Pulse' })
  Object.assign(b7, { tagline: 'Get stronger without guessing.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Built in Stockholm' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'plasma'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'ripple-rings'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
