import { defineNavbar } from './components/uiverse/navbar'
import { defineHeroCentered } from './components/uiverse/hero-centered'
import { defineFeaturesSteps } from './components/uiverse/features-steps'
import { defineEventsList } from './components/uiverse/events-list'
import { defineTeamGrid } from './components/uiverse/team-grid'
import { defineTestimonialsGrid } from './components/uiverse/testimonials-grid'
import { definePricingToggle } from './components/uiverse/pricing-toggle'
import { defineCtaBanner } from './components/uiverse/cta-banner'
import { defineFooterNewsletter } from './components/uiverse/footer-newsletter'
import { defineWaveLines } from './components/uiverse-pro/wave-lines'
import { defineSandDunes } from './components/uiverse-pro/sand-dunes'
import { coaches, footer, how, lessons, nav, plans, reviews, themeStyle } from './content'

// Surf school: Swell, a surf school in Portugal: a bright sea-blue page with drawn wave lines behind the hero, three steps to standing up, lessons with places left, coaches, reviews, prices and a sign-off over moving dunes.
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

export function mountSurfSchoolPage(root: HTMLElement) {
  const main = document.createElement('main')
  main.dataset.template = 'surf-school'
  main.dataset.uvScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesSteps()
  defineEventsList()
  defineTeamGrid()
  defineTestimonialsGrid()
  definePricingToggle()
  defineCtaBanner()
  defineFooterNewsletter()
  defineWaveLines()
  defineSandDunes()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Swell' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'lessons' })
  Object.assign(b0, { cta: 'Book a lesson' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'Winter swell, warm wetsuits' })
  Object.assign(b1, { title: 'Stand up on your first morning' })
  Object.assign(b1, { subtitle: 'Small groups, patient coaches and the friendliest beach break in Ericeira. Most people catch a wave in their first two hours.' })
  Object.assign(b1, { primary: 'Book a lesson' })
  Object.assign(b1, { secondary: 'See the forecast' })
  const s1 = document.createElement('uv-wave-lines')

  const b2 = document.createElement('uv-features-steps')
  Object.assign(b2, { title: 'From sand to green wave' })
  Object.assign(b2, { subtitle: 'Three steps, usually three days.' })
  Object.assign(b2, { items: how })
  const b3 = document.createElement('uv-events-list')
  Object.assign(b3, { heading: 'Lessons and camps' })
  Object.assign(b3, { subheading: 'Six people per coach, never more.' })
  Object.assign(b3, { events: lessons })
  const b4 = document.createElement('uv-team-grid')
  Object.assign(b4, { title: 'Your coaches' })
  Object.assign(b4, { subtitle: 'Locals, lifeguards and very good at pushing.' })
  Object.assign(b4, { members: coaches })
  const b5 = document.createElement('uv-testimonials-grid')
  Object.assign(b5, { title: 'Wet, happy people' })
  Object.assign(b5, { subtitle: 'From first-timers to members.' })
  Object.assign(b5, { items: reviews })
  const b6 = document.createElement('uv-pricing-toggle')
  Object.assign(b6, { title: 'Prices' })
  Object.assign(b6, { subtitle: 'Board, wetsuit and photos included.' })
  Object.assign(b6, { plans: plans })
  Object.assign(b6, { yearly: false })
  const b7 = document.createElement('uv-cta-banner')
  Object.assign(b7, { title: 'The waves are good this week' })
  Object.assign(b7, { subtitle: 'Book by Thursday and we hold a board in your size.' })
  Object.assign(b7, { primary: 'Book a lesson' })
  Object.assign(b7, { secondary: 'Ask a coach' })
  const s7 = document.createElement('uv-sand-dunes')
  Object.assign(s7, { speed: 0.6 })
  const b8 = document.createElement('uv-footer-newsletter')
  Object.assign(b8, { brand: 'Swell' })
  Object.assign(b8, { tagline: 'Surf lessons in Ericeira.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { note: 'Ericeira, Portugal' })
  main.append(section(b0), section(b1, s1, 'wave-lines'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'sand-dunes'), section(b8))
  root.append(main)
}
