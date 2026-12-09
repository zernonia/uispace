// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineFeaturesSteps } from '@registry/web/features-steps'
import { defineOnboardingWelcome } from '@registry/web/onboarding-welcome'
import { defineResourceLibrary } from '@registry/web/resource-library'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineBubbles } from '@registry-pro/web/bubbles'
import { defineVoxelWave } from '@registry-pro/web/voxel-wave'
import { ages, footer, how, library, loves, nav, parents, plans, themeStyle } from '../template-content/kids-learning'

// Kids learning app: Pebble, maths games for curious kids: a bright, rounded page with bubbles rising behind the hero, three steps, a welcome flow for parents, a resource library, parents’ voices, plans and a banner over bouncing voxels.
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
  main.dataset.template = 'kids-learning'
  main.dataset.uvScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineFeaturesSteps()
  defineOnboardingWelcome()
  defineResourceLibrary()
  defineTestimonialsMarquee()
  definePricingToggle()
  defineCtaBanner()
  defineFooterNewsletter()
  defineBubbles()
  defineVoxelWave()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Pebble' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'games' })
  Object.assign(b0, { cta: 'Play free' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'No ads. No streaks. No shouting.' })
  Object.assign(b1, { title: 'Maths that feels like playing' })
  Object.assign(b1, { subtitle: 'Ten-minute games about numbers, shapes and patterns for ages 4 to 11, that adjust to your child as they play.' })
  Object.assign(b1, { primary: 'Play free' })
  Object.assign(b1, { secondary: 'For schools' })
  const s1 = document.createElement('uv-bubbles')

  const b2 = document.createElement('uv-features-steps')
  Object.assign(b2, { title: 'How Pebble works' })
  Object.assign(b2, { subtitle: 'Ten minutes a day is plenty.' })
  Object.assign(b2, { items: how })
  const b3 = document.createElement('uv-onboarding-welcome')
  Object.assign(b3, { product: 'Pebble' })
  Object.assign(b3, { roles: ages })
  Object.assign(b3, { interests: loves })
  const b4 = document.createElement('uv-resource-library')
  Object.assign(b4, { heading: 'For grown-ups' })
  Object.assign(b4, { subheading: 'Guides, songs and printables to play away from the screen.' })
  Object.assign(b4, { resources: library })
  const b5 = document.createElement('uv-testimonials-marquee')
  Object.assign(b5, { title: 'Parents say' })
  Object.assign(b5, { items: parents })
  const b6 = document.createElement('uv-pricing-toggle')
  Object.assign(b6, { title: 'Free to play' })
  Object.assign(b6, { subtitle: 'Five games free forever. Family unlocks the rest.' })
  Object.assign(b6, { plans: plans })
  const b7 = document.createElement('uv-cta-banner')
  Object.assign(b7, { title: 'Their first game is ready' })
  Object.assign(b7, { subtitle: 'No sign-up needed to try.' })
  Object.assign(b7, { primary: 'Play now' })
  Object.assign(b7, { secondary: 'Get the app' })
  const s7 = document.createElement('uv-voxel-wave')
  Object.assign(s7, { speed: 0.7 })
  const b8 = document.createElement('uv-footer-newsletter')
  Object.assign(b8, { brand: 'Pebble' })
  Object.assign(b8, { tagline: 'Maths that feels like playing.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { note: 'Made in Dublin' })
  main.append(section(b0), section(b1, s1, 'bubbles'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'voxel-wave'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
