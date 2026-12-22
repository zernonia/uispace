// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineOnboardingWelcome } from '@registry/web/onboarding-welcome'
import { defineTestimonialsGrid } from '@registry/web/testimonials-grid'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineBreathingSphere } from '@registry-pro/web/breathing-sphere'
import { defineAurora } from '@registry/web/aurora'
import { faqs, footer, goals, moments, nav, plans, practices, reviews, themeStyle } from '../template-content/meditation'

// Meditation app: Still, three-minute meditations: a soft sage page that breathes, with a sphere that rises and settles behind the hero, practices that open as you hover, a welcome flow, reviews, two plans and aurora behind the sign-off.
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
  main.dataset.template = 'meditation'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesList()
  defineOnboardingWelcome()
  defineTestimonialsGrid()
  definePricingToggle()
  defineFaqSplit()
  defineCtaBanner()
  defineFooterColumns()
  defineBreathingSphere()
  defineAurora()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Still' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'practice' })
  Object.assign(b0, { cta: 'Start breathing' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { badge: 'New: sleep sessions that fade on their own' })
  Object.assign(b1, { title: 'Three minutes is enough' })
  Object.assign(b1, { subtitle: 'Still is meditation without the guilt: short sessions, a calm voice and a sphere that breathes with you. Miss a week; it will be here.' })
  Object.assign(b1, { primary: 'Try a session' })
  Object.assign(b1, { secondary: 'How it works' })
  const s1 = document.createElement('us-breathing-sphere')
  Object.assign(s1, { speed: 0.6 })
  Object.assign(s1, { colors: ['oklch(0.5 0.12 150)', 'oklch(0.58 0.1 175)', 'oklch(0.56 0.11 125)'] })
  const b2 = document.createElement('us-features-list')
  Object.assign(b2, { heading: 'Made for people who think they cannot meditate' })
  Object.assign(b2, { subheading: 'Which is most of us.' })
  Object.assign(b2, { eyebrow: 'The practice' })
  Object.assign(b2, { items: practices })
  Object.assign(b2, { button: 'Read the architecture' })
  const b3 = document.createElement('us-onboarding-welcome')
  Object.assign(b3, { product: 'Still' })
  Object.assign(b3, { hint: 'We’ll tune examples and templates to fit.' })
  Object.assign(b3, { interestsQuestion: 'What are you building?' })
  Object.assign(b3, { roles: goals })
  Object.assign(b3, { interests: moments })
  const b4 = document.createElement('us-testimonials-grid')
  Object.assign(b4, { title: 'Quietly loved' })
  Object.assign(b4, { subtitle: 'From night shifts, school runs and start-ups.' })
  Object.assign(b4, { items: reviews })
  const b5 = document.createElement('us-pricing-toggle')
  Object.assign(b5, { title: 'Free to begin' })
  Object.assign(b5, { subtitle: 'The daily session is free forever.' })
  Object.assign(b5, { plans: plans })
  const b6 = document.createElement('us-faq-split')
  Object.assign(b6, { title: 'Gentle questions' })
  Object.assign(b6, { subtitle: 'Write to us any time: hello@still.app' })
  Object.assign(b6, { items: faqs })
  const b7 = document.createElement('us-cta-banner')
  Object.assign(b7, { title: 'Breathe with us tonight' })
  Object.assign(b7, { subtitle: 'Three minutes. No account needed for your first session.' })
  Object.assign(b7, { primary: 'Start now' })
  Object.assign(b7, { secondary: 'Get the app' })
  const s7 = document.createElement('us-aurora')
  Object.assign(s7, { speed: 0.5 })
  const b8 = document.createElement('us-footer-columns')
  Object.assign(b8, { brand: 'Still' })
  Object.assign(b8, { tagline: 'Three minutes is enough.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { legal: '© 2026 Still Practice Ltd.' })
  main.append(section(b0), section(b1, s1, 'breathing-sphere'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'aurora'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
