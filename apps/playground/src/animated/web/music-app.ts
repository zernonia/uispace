// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroApp } from '@registry/web/hero-app'
import { defineFeaturesList } from '@registry/web/features-list'
import { definePodcastEpisodes } from '@registry/web/podcast-episodes'
import { defineReviewsSummary } from '@registry/web/reviews-summary'
import { definePricingSingle } from '@registry/web/pricing-single'
import { defineCtaDownload } from '@registry/web/cta-download'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineSoundSphere } from '@registry-pro/web/sound-sphere'
import { definePointWave } from '@registry-pro/web/point-wave'
import { features, footer, platforms, reviews, screens, sessions, themeStyle } from '../template-content/music-app'

// Music app: Wavelength, music that adapts to what you are doing: a hot-pink night page whose app hero sits on a pulsing sound sphere, with live sessions, reviews, one plan and a download over a rolling sea of points.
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
  main.dataset.template = 'music-app'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroApp()
  defineFeaturesList()
  definePodcastEpisodes()
  defineReviewsSummary()
  definePricingSingle()
  defineCtaDownload()
  defineFooterNewsletter()
  defineSoundSphere()
  definePointWave()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Wavelength' })
  Object.assign(b0, { links: [{ id: 'listen', label: 'Listen' }, { id: 'sessions', label: 'Sessions' }, { id: 'pricing', label: 'Pricing' }] })
  Object.assign(b0, { value: 'listen' })
  Object.assign(b0, { cta: 'Get the app' })
  const b1 = document.createElement('us-hero-app')
  Object.assign(b1, { heading: 'Music that knows what you are doing' })
  Object.assign(b1, { subheading: 'Writing, coding, running or falling asleep: Wavelength plays music made for the moment, and never the same mix twice.' })
  Object.assign(b1, { screens: screens })
  Object.assign(b1, { rating: '4.9 from 41,000 ratings' })
  const s1 = document.createElement('us-sound-sphere')
  Object.assign(s1, { speed: 0.8 })
  const b2 = document.createElement('us-features-list')
  Object.assign(b2, { heading: 'Not a playlist. A soundtrack.' })
  Object.assign(b2, { subheading: 'Generated from stems recorded by real musicians, shaped by what you are doing right now.' })
  Object.assign(b2, { eyebrow: 'How it works' })
  Object.assign(b2, { items: features })
  Object.assign(b2, { button: 'Hear a sample' })
  const b3 = document.createElement('us-podcast-episodes')
  Object.assign(b3, { show: 'Live sessions' })
  Object.assign(b3, { heading: 'Recorded this week' })
  Object.assign(b3, { episodes: sessions })
  const b4 = document.createElement('us-reviews-summary')
  Object.assign(b4, { reviews: reviews })
  Object.assign(b4, { heading: 'What listeners say' })
  const b5 = document.createElement('us-pricing-single')
  Object.assign(b5, { plan: 'Wavelength Premium' })
  Object.assign(b5, { text: 'Every mode, offline downloads and the live sessions. Share it with your household.' })
  Object.assign(b5, { monthly: 9 })
  Object.assign(b5, { yearly: 7 })
  Object.assign(b5, { features: ['Every mode', 'Offline downloads', 'Live sessions', 'Up to 6 people', 'Sleep fade'] })
  Object.assign(b5, { minSeats: 1 })
  const b6 = document.createElement('us-cta-download')
  Object.assign(b6, { heading: 'Press play on focus' })
  Object.assign(b6, { subheading: 'Free for a month, then less than a coffee.' })
  Object.assign(b6, { app: 'Wavelength' })
  Object.assign(b6, { version: '5.2' })
  Object.assign(b6, { platforms: platforms })
  const s6 = document.createElement('us-point-wave')

  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Wavelength' })
  Object.assign(b7, { tagline: 'Music that knows what you are doing.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Made in Amsterdam' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'sound-sphere'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'point-wave'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
