import { defineNavbar } from './components/uispace/navbar'
import { defineHeroCentered } from './components/uispace/hero-centered'
import { defineStatsCounters } from './components/uispace/stats-counters'
import { defineFeaturesSteps } from './components/uispace/features-steps'
import { defineEventsList } from './components/uispace/events-list'
import { defineTestimonialsGrid } from './components/uispace/testimonials-grid'
import { defineFaqSplit } from './components/uispace/faq-split'
import { defineFooterNewsletter } from './components/uispace/footer-newsletter'
import { defineTornado } from './components/uispace-pro/tornado'
import { faqs, footer, how, nav, numbers, reviews, tours, themeStyle } from './content'

// Adventure tours: Stormfront, storm-chasing tours on the Great Plains: a tornado twisting behind the hero, numbers, how a day goes, dates with seats left, guests’ words and honest answers.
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

export function mountStormToursPage(root: HTMLElement) {
  const main = document.createElement('main')
  main.dataset.template = 'storm-tours'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineStatsCounters()
  defineFeaturesSteps()
  defineEventsList()
  defineTestimonialsGrid()
  defineFaqSplit()
  defineFooterNewsletter()
  defineTornado()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Stormfront' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'tours' })
  Object.assign(b0, { cta: 'Book a seat' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: '2027 season: May 8 – July 2' })
  Object.assign(b1, { title: 'Chase the biggest weather on Earth' })
  Object.assign(b1, { subtitle: 'Seven to ten days on the Great Plains with meteorologists who have seen 214 tornadoes, from a safe and very good view.' })
  Object.assign(b1, { primary: 'See the tours' })
  Object.assign(b1, { secondary: 'How we stay safe' })
  const s1 = document.createElement('us-tornado')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('us-stats-counters')
  Object.assign(b2, { heading: 'Sixteen seasons' })
  Object.assign(b2, { subtitle: 'Counted carefully, chased carefully.' })
  Object.assign(b2, { items: numbers })
  const b3 = document.createElement('us-features-steps')
  Object.assign(b3, { title: 'A day on tour' })
  Object.assign(b3, { subtitle: 'Forecast, drive, watch, repeat.' })
  Object.assign(b3, { items: how })
  const b4 = document.createElement('us-events-list')
  Object.assign(b4, { heading: '2027 tours' })
  Object.assign(b4, { subheading: 'Eight guests per van, two guides.' })
  Object.assign(b4, { events: tours })
  const b5 = document.createElement('us-testimonials-grid')
  Object.assign(b5, { title: 'From the van' })
  Object.assign(b5, { subtitle: 'Guests, in their own words.' })
  Object.assign(b5, { items: reviews })
  const b6 = document.createElement('us-faq-split')
  Object.assign(b6, { title: 'The honest answers' })
  Object.assign(b6, { subtitle: 'Or call us: we love talking about weather.' })
  Object.assign(b6, { items: faqs })
  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Stormfront' })
  Object.assign(b7, { tagline: 'Storm-chasing tours since 2011.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Norman, Oklahoma' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'tornado'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7))
  root.append(main)
}
