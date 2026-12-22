// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbarMega } from '@registry/web/navbar-mega'
import { defineHeroTerminal } from '@registry/web/hero-terminal'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineIntegrationsGrid } from '@registry/web/integrations-grid'
import { defineBlogFeatured } from '@registry/web/blog-featured'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineLowPolyPlanet } from '@registry-pro/web/low-poly-planet'
import { defineVoxelText } from '@registry-pro/web/voxel-text'
import { footer, integrations, menus, plans, reasons, showcase, themeStyle } from '../template-content/game-engine'

// Game engine: Facet, a small fast 3D engine for the web: a low-poly planet turning behind a terminal hero, why it is different, integrations, the showcase, plans and a banner in spinning voxel letters.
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
  main.dataset.template = 'game-engine'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbarMega()
  defineHeroTerminal()
  defineFeaturesList()
  defineIntegrationsGrid()
  defineBlogFeatured()
  definePricingToggle()
  defineCtaBanner()
  defineFooterColumns()
  defineLowPolyPlanet()
  defineVoxelText()
  const b0 = document.createElement('us-navbar-mega')
  Object.assign(b0, { brand: 'facet' })
  Object.assign(b0, { menus: menus })
  Object.assign(b0, { links: ['Showcase', 'Pricing'] })
  Object.assign(b0, { cta: 'Get started' })
  const b1 = document.createElement('us-hero-terminal')
  Object.assign(b1, { badge: 'Facet 2.0: compute shaders' })
  Object.assign(b1, { title: 'Ship 3D games that load instantly' })
  Object.assign(b1, { subtitle: 'A WebGPU engine with an editor inside your dev server. Forty-one kilobytes to a spinning cube.' })
  Object.assign(b1, { command: 'npm create facet@latest' })
  Object.assign(b1, { output: 'Ready. Import the component and press save.' })
  Object.assign(b1, { primary: 'Read the docs' })
  const s1 = document.createElement('us-low-poly-planet')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-features-list')
  Object.assign(b2, { heading: 'Small, fast, typed' })
  Object.assign(b2, { subheading: 'An engine that gets out of the way.' })
  Object.assign(b2, { eyebrow: 'Why Facet' })
  Object.assign(b2, { items: reasons })
  Object.assign(b2, { button: 'See examples' })
  const b3 = document.createElement('us-integrations-grid')
  Object.assign(b3, { title: 'Plays well with' })
  Object.assign(b3, { subtitle: 'Your tools, from Blender to Steam.' })
  Object.assign(b3, { items: integrations })
  const b4 = document.createElement('us-blog-featured')
  Object.assign(b4, { heading: 'Showcase and releases' })
  Object.assign(b4, { subheading: 'What people are making.' })
  Object.assign(b4, { posts: showcase })
  const b5 = document.createElement('us-pricing-toggle')
  Object.assign(b5, { title: 'Open source, with help when you need it' })
  Object.assign(b5, { subtitle: 'The engine is MIT. Studio adds the services.' })
  Object.assign(b5, { plans: plans })
  const b6 = document.createElement('us-cta-banner')
  Object.assign(b6, { title: 'Jam #32 starts Friday' })
  Object.assign(b6, { subtitle: 'Theme revealed at 18:00 UTC. Forty-eight hours. Prizes.' })
  Object.assign(b6, { primary: 'Join the jam' })
  Object.assign(b6, { secondary: 'Past winners' })
  const s6 = document.createElement('us-voxel-text')
  Object.assign(s6, { text: 'FACET' })
  Object.assign(s6, { speed: 0.6 })
  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'facet' })
  Object.assign(b7, { tagline: '3D for the web.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { legal: '© 2026 Facet contributors. MIT licensed.' })
  main.append(section(b0), section(b1, s1, 'low-poly-planet'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'voxel-text'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
