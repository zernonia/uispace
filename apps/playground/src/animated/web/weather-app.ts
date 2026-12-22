// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroApp } from '@registry/web/hero-app'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { definePricingSingle } from '@registry/web/pricing-single'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineRainGlass } from '@registry-pro/web/rain-glass'
import { defineBirdFlock } from '@registry-pro/web/bird-flock'
import { footer, platforms, reviews, screens, story, themeStyle } from '../template-content/weather-app'

// Weather app: Nimbus, weather that tells you what to wear: a rain-on-glass hero with the app sliding through screens, the features told as you scroll, reviews, one plan and a download with birds wheeling behind it.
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
  main.dataset.template = 'weather-app'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroApp()
  defineFeaturesScroll()
  defineReviewsSummary()
  definePricingSingle()
  defineCtaDownload()
  defineFooterNewsletter()
  defineRainGlass()
  defineBirdFlock()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Nimbus' })
  Object.assign(b0, { links: [{ id: 'app', label: 'App' }, { id: 'plus', label: 'Nimbus+' }, { id: 'data', label: 'Our data' }] })
  Object.assign(b0, { value: 'app' })
  Object.assign(b0, { cta: 'Get Nimbus' })
  const b1 = document.createElement('us-hero-app')
  Object.assign(b1, { heading: 'Know when to take the umbrella' })
  Object.assign(b1, { subheading: 'Rain to the minute, and what to wear in plain words. Nimbus blends radar from four agencies, so it is right more often than the sky.' })
  Object.assign(b1, { screens: screens })
  Object.assign(b1, { rating: '4.8 from 96,000 ratings' })
  const s1 = document.createElement('us-rain-glass')

  const b2 = document.createElement('us-features-scroll')
  Object.assign(b2, { heading: 'Weather, translated' })
  Object.assign(b2, { subheading: 'Scroll for the three things Nimbus does differently.' })
  Object.assign(b2, { items: story })
  const b3 = document.createElement('us-reviews-summary')
  Object.assign(b3, { reviews: reviews })
  Object.assign(b3, { heading: 'Dry, happy people' })
  const b4 = document.createElement('us-pricing-single')
  Object.assign(b4, { plan: 'Nimbus+' })
  Object.assign(b4, { text: 'Minute-by-minute rain, plans that move with the weather and no ads. Share with your family.' })
  Object.assign(b4, { monthly: 3 })
  Object.assign(b4, { yearly: 2 })
  Object.assign(b4, { features: ['Minute rain alerts', 'Plan around rain', 'No ads', 'Family sharing', 'Widgets'] })
  Object.assign(b4, { minSeats: 1 })
  const b5 = document.createElement('us-cta-download')
  Object.assign(b5, { heading: 'Free, with no ads for a month' })
  Object.assign(b5, { subheading: 'Then free forever, or Nimbus+ for the good stuff.' })
  Object.assign(b5, { app: 'Nimbus' })
  Object.assign(b5, { version: '7.1' })
  Object.assign(b5, { platforms: platforms })
  const s5 = document.createElement('us-bird-flock')

  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'Nimbus' })
  Object.assign(b6, { tagline: 'Weather, translated.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Made in Edinburgh, where it rains' })
  Object.assign(b6, { heading: 'Get the monthly drop' })
  Object.assign(b6, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'rain-glass'), section(b2), section(b3), section(b4), section(b5, s5, 'bird-flock'), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
