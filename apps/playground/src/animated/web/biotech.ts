// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineTeamMembers } from '@registry/web/team-members'
import { defineCareersList } from '@registry/web/careers-list'
import { defineBlogFeatured } from '@registry/web/blog-featured'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineDnaHelix } from '@registry-pro/web/dna-helix'
import { defineVoronoi } from '@registry-pro/web/voronoi'
import { footer, nav, news, numbers, people, programmes, roles, themeStyle } from '../template-content/biotech'

// Biotech company: Helixa, one-time gene therapies: a clean light page with a turning double helix behind the hero, numbers, the pipeline, the people, open roles and news, over a cell pattern at the foot.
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
  main.dataset.template = 'biotech'
  main.dataset.uvScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineStatsCounters()
  defineFeaturesList()
  defineTeamMembers()
  defineCareersList()
  defineBlogFeatured()
  defineFooterColumns()
  defineDnaHelix()
  defineVoronoi()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Helixa' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'science' })
  Object.assign(b0, { cta: 'For patients' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'HLX-101 Phase 3 fully enrolled' })
  Object.assign(b1, { title: 'One treatment, for life' })
  Object.assign(b1, { subtitle: 'Helixa designs gene therapies for inherited diseases, so a single dose can replace a lifetime of treatment.' })
  Object.assign(b1, { primary: 'Our pipeline' })
  Object.assign(b1, { secondary: 'Clinical trials' })
  const s1 = document.createElement('uv-dna-helix')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('uv-stats-counters')
  Object.assign(b2, { heading: 'Where we are' })
  Object.assign(b2, { subtitle: 'As of December 2026.' })
  Object.assign(b2, { items: numbers })
  const b3 = document.createElement('uv-features-list')
  Object.assign(b3, { heading: 'The pipeline' })
  Object.assign(b3, { subheading: 'Three programmes in the clinic, one platform behind them.' })
  Object.assign(b3, { eyebrow: 'Programmes' })
  Object.assign(b3, { items: programmes })
  Object.assign(b3, { button: 'Read the science' })
  const b4 = document.createElement('uv-team-members')
  Object.assign(b4, { heading: 'Leadership' })
  Object.assign(b4, { subheading: 'Tap a card.' })
  Object.assign(b4, { people: people })
  const b5 = document.createElement('uv-careers-list')
  Object.assign(b5, { heading: 'Join Helixa' })
  Object.assign(b5, { subheading: 'Ninety-six people, one lab, a lot of hope.' })
  Object.assign(b5, { jobs: roles })
  const b6 = document.createElement('uv-blog-featured')
  Object.assign(b6, { heading: 'News' })
  Object.assign(b6, { subheading: 'From the lab and the clinic.' })
  Object.assign(b6, { posts: news })
  const b7 = document.createElement('uv-footer-columns')
  Object.assign(b7, { brand: 'Helixa' })
  Object.assign(b7, { tagline: 'Gene therapies for inherited disease.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { legal: '© 2026 Helixa Therapeutics Ltd.' })
  const s7 = document.createElement('uv-voronoi')
  Object.assign(s7, { speed: 0.4 })
  main.append(section(b0), section(b1, s1, 'dna-helix'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7, s7, 'voronoi'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
