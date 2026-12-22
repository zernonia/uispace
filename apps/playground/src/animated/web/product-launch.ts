// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCalendar } from '@registry/web/hero-calendar'
import { defineFeaturesShowcase } from '@registry/web/features-showcase'
import { defineBentoProduct } from '@registry/web/bento-product'
import { defineTestimonialsGrid } from '@registry/web/testimonials-grid'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaCountdown } from '@registry/web/cta-countdown'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { bento, faqs, footer, invites, nav, screens, testimonials, week, themeStyle } from '../template-content/product-launch'

// Product launch: Halo 2.0, a calendar app’s launch: warm and rounded, opening on a week you can send meetings to and watch them move around your focus time, with the new screens, the details in a bento, early users, answers and one thing to do: leave your email.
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
  main.dataset.template = 'product-launch'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCalendar()
  defineFeaturesShowcase()
  defineBentoProduct()
  defineTestimonialsGrid()
  defineFaqSplit()
  defineCtaCountdown()
  defineFooterColumns()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Halo' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'whats-new' })
  Object.assign(b0, { cta: 'Get notified' })
  const b1 = document.createElement('us-hero-calendar')
  Object.assign(b1, { heading: 'A calendar that protects your time' })
  Object.assign(b1, { days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] })
  Object.assign(b1, { events: week })
  Object.assign(b1, { subheading: 'Mark the hours you need to think. Halo 2.0 moves meetings around them, and tells everyone why.' })
  Object.assign(b1, { button: 'Get notified' })
  Object.assign(b1, { note: 'One email, the minute it’s live. Free for everyone on Halo 1.' })
  Object.assign(b1, { invites: invites })
  Object.assign(b1, { invite: 'Send it a meeting' })
  Object.assign(b1, { hint: 'Drag a meeting onto a focus block.' })
  Object.assign(b1, { moved: '{title} moved to {when}. {who} knows why.' })
  const b2 = document.createElement('us-features-showcase')
  Object.assign(b2, { title: 'Three things your calendar never did' })
  Object.assign(b2, { items: screens })
  Object.assign(b2, { subtitle: 'Pick one, or let it play.' })
  Object.assign(b2, { interval: 5000 })
  const b3 = document.createElement('us-bento-product')
  Object.assign(b3, { title: 'Then it gets out of the way' })
  Object.assign(b3, { cards: bento })
  const b4 = document.createElement('us-testimonials-grid')
  Object.assign(b4, { title: '12,000 people had it early' })
  Object.assign(b4, { items: testimonials })
  Object.assign(b4, { subtitle: 'What they told us after a month with the beta.' })
  const b5 = document.createElement('us-faq-split')
  Object.assign(b5, { title: 'Before launch day' })
  Object.assign(b5, { items: faqs })
  Object.assign(b5, { subtitle: 'Anything else? hello@halo.app, and a person answers.' })
  const b6 = document.createElement('us-cta-countdown')
  Object.assign(b6, { title: 'Halo 2.0 is out in' })
  Object.assign(b6, { until: Date.now() + 3 * 864e5 + 5 * 36e5 + 17 * 6e4 })
  Object.assign(b6, { subtitle: 'Leave your email and be first through the door.' })
  Object.assign(b6, { button: 'Get notified' })
  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'Halo' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { tagline: 'The calendar that protects your time.' })
  Object.assign(b7, { legal: '© 2026 Halo Calendar Co.' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
