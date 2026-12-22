// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroBooking } from '@registry/web/hero-booking'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineTestimonialsGrid } from '@registry/web/testimonials-grid'
import { defineTeamGrid } from '@registry/web/team-grid'
import { defineEventsList } from '@registry/web/events-list'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineWaveLines } from '@registry/web/wave-lines'
import { camps, coaches, faqs, footer, hero, levels, morning, mornings, nav, reviews, themeStyle } from '../template-content/surf-school'

// Surf school: Swell, a surf school in Portugal: a full-width photo you can book from, with the level, the morning and its waves, then the first lesson hour by hour in photos, reviews, coaches, camps, honest answers and a sign-off over drawn waves.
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
  main.dataset.template = 'surf-school'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroBooking()
  defineFeaturesAlternating()
  defineTestimonialsGrid()
  defineTeamGrid()
  defineEventsList()
  defineFaqSplit()
  defineCtaBanner()
  defineFooterNewsletter()
  defineWaveLines()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Swell' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'lessons' })
  Object.assign(b0, { cta: 'Book a lesson' })
  const b1 = document.createElement('us-hero-booking')
  Object.assign(b1, { heading: 'Stand up on your first morning' })
  Object.assign(b1, { image: hero })
  Object.assign(b1, { choices: levels })
  Object.assign(b1, { days: mornings })
  Object.assign(b1, { subheading: 'Two hours with a coach who pushes you into the right wave. Board and wetsuit included.' })
  Object.assign(b1, { alt: 'Three surfers riding the same small green wave' })
  Object.assign(b1, { ink: 'dark' })
  Object.assign(b1, { note: '4.9 from 1,280 first-timers' })
  Object.assign(b1, { choicesLabel: 'Who’s surfing?' })
  Object.assign(b1, { daysLabel: 'Which morning in January?' })
  Object.assign(b1, { currency: 'EUR' })
  Object.assign(b1, { done: '{what}, {when}. We’re holding your board.' })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { items: morning })
  Object.assign(b2, { heading: 'Your first morning' })
  const b3 = document.createElement('us-testimonials-grid')
  Object.assign(b3, { title: 'Wet, happy people' })
  Object.assign(b3, { items: reviews })
  Object.assign(b3, { subtitle: '1,280 of them rated their first lesson. The average is 4.9.' })
  const b4 = document.createElement('us-team-grid')
  Object.assign(b4, { title: 'Who’ll be in the water with you' })
  Object.assign(b4, { members: coaches })
  Object.assign(b4, { subtitle: 'The same four faces, all season.' })
  const b5 = document.createElement('us-events-list')
  Object.assign(b5, { heading: 'Stay a bit longer' })
  Object.assign(b5, { events: camps })
  Object.assign(b5, { subheading: 'Camps for when one morning wasn’t enough.' })
  Object.assign(b5, { button: 'Save my place' })
  Object.assign(b5, { joined: 'Place saved' })
  const b6 = document.createElement('us-faq-split')
  Object.assign(b6, { title: 'What everyone asks' })
  Object.assign(b6, { items: faqs })
  Object.assign(b6, { subtitle: 'Or call Rita on +351 261 555 018. She likes talking about waves.' })
  const b7 = document.createElement('us-cta-banner')
  Object.assign(b7, { title: 'Saturday looks good. Three places left.' })
  Object.assign(b7, { subtitle: 'Didn’t stand up? Your next lesson is free.' })
  Object.assign(b7, { primary: 'Book a lesson' })
  Object.assign(b7, { secondary: 'Ask a coach' })
  const s7 = document.createElement('us-wave-lines')

  const b8 = document.createElement('us-footer-newsletter')
  Object.assign(b8, { brand: 'Swell' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { tagline: 'Surf lessons in Ericeira.' })
  Object.assign(b8, { note: 'Ericeira, Portugal' })
  Object.assign(b8, { heading: 'The Friday forecast' })
  Object.assign(b8, { text: 'Which mornings are good for beginners this week, from a coach who checked.' })
  Object.assign(b8, { placeholder: 'you@example.com' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'wave-lines'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
