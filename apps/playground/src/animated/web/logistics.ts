// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineLogosCycle } from '@registry/web/logos-cycle'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineFeaturesScroll } from '@registry/web/features-scroll'
import { defineCaseStudy } from '@registry/web/case-study'
import { definePricingSlider } from '@registry/web/pricing-slider'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineGlobe } from '@registry-pro/web/globe'
import { defineDotField } from '@registry-pro/web/dot-field'
import { carriers, footer, included, menus, numbers, results, steps, volume, themeStyle } from '../template-content/logistics'

// Freight forwarder: Meridian Freight, shipping with live tracking: a globe turning behind the hero, carriers, numbers that count up, the journey told as you scroll, a customer story, volume pricing and a field of dots.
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
  main.dataset.template = 'logistics'
  main.dataset.uvScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroCentered()
  defineLogosCycle()
  defineStatsCounters()
  defineFeaturesScroll()
  defineCaseStudy()
  definePricingSlider()
  defineCtaEmail()
  defineFooterColumns()
  defineGlobe()
  defineDotField()
  const b0 = document.createElement('uv-navbar-mega')
  Object.assign(b0, { brand: 'Meridian' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Pricing', 'Track'] })
  Object.assign(b0, { cta: 'Get a quote' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'Live tracking on every container' })
  Object.assign(b1, { title: 'Ship anywhere, and know where it is' })
  Object.assign(b1, { subtitle: 'Ocean, air and rail across 142 ports, with customs filed for you and a real person who answers the phone.' })
  Object.assign(b1, { primary: 'Get a quote' })
  Object.assign(b1, { secondary: 'Track a shipment' })
  const s1 = document.createElement('uv-globe')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('uv-logos-cycle')
  Object.assign(b2, { heading: 'Booking space with' })
  Object.assign(b2, { logos: carriers })
  const b3 = document.createElement('uv-stats-counters')
  Object.assign(b3, { heading: 'This year on Meridian' })
  Object.assign(b3, { subtitle: 'Updated every Monday.' })
  Object.assign(b3, { items: numbers })
  const b4 = document.createElement('uv-features-scroll')
  Object.assign(b4, { heading: 'From quote to quayside' })
  Object.assign(b4, { subheading: 'Scroll through a shipment.' })
  Object.assign(b4, { items: steps })
  const b5 = document.createElement('uv-case-study')
  Object.assign(b5, { company: 'Oakleaf Home' })
  Object.assign(b5, { quote: 'We ship 900 containers a year from Asia. Meridian cut late deliveries by forty percent and nobody chases paperwork any more.' })
  Object.assign(b5, { author: 'Grace Lin' })
  Object.assign(b5, { byline: 'Head of supply chain, Oakleaf Home' })
  Object.assign(b5, { metrics: results })
  Object.assign(b5, { hue: 220 })
  const b6 = document.createElement('uv-pricing-slider')
  Object.assign(b6, { title: 'Platform pricing' })
  Object.assign(b6, { subtitle: 'Freight is quoted per shipment. The platform is priced by volume.' })
  Object.assign(b6, { unit: 'shipments a year' })
  Object.assign(b6, { stops: volume })
  Object.assign(b6, { index: 1 })
  Object.assign(b6, { features: included })
  const b7 = document.createElement('uv-cta-email')
  Object.assign(b7, { title: 'Rates move. We tell you first.' })
  Object.assign(b7, { subtitle: 'A weekly note on freight rates and port delays.' })
  Object.assign(b7, { placeholder: 'you@company.com' })
  Object.assign(b7, { button: 'Subscribe' })
  const s7 = document.createElement('uv-dot-field')

  const b8 = document.createElement('uv-footer-columns')
  Object.assign(b8, { brand: 'Meridian Freight' })
  Object.assign(b8, { tagline: 'Shipping you can see.' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { legal: '© 2026 Meridian Freight Ltd.' })
  main.append(section(b0), section(b1, s1, 'globe'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'dot-field'), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
