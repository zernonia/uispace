// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineTeamGrid } from '@registry/web/team-grid'
import { defineLogosCycle } from '@registry/web/logos-cycle'
import { defineContactForm } from '@registry/web/contact-form'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { clients, contact, footer, nav, numbers, team, themeStyle } from '../template-content/company'

// Company and team: Fieldnote, a small research studio: an editorial about page in serif type and forest green, with the numbers that count up, the four people, the clients and a way to write to them.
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
  main.dataset.template = 'company'
  main.dataset.usScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineStatsCounters()
  defineTeamGrid()
  defineLogosCycle()
  defineContactForm()
  defineFooterColumns()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Fieldnote' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'about' })
  Object.assign(b0, { cta: 'Start a project' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { title: 'We go and ask the people you are building for' })
  Object.assign(b1, { badge: 'Taking two projects for spring' })
  Object.assign(b1, { subtitle: 'Fieldnote is a four-person research studio. We sit with your users, in their kitchens and clinics and depots, and come back with what to build next.' })
  Object.assign(b1, { primary: 'Start a project' })
  Object.assign(b1, { secondary: 'Read our method' })
  const b2 = document.createElement('us-stats-counters')
  Object.assign(b2, { items: numbers })
  Object.assign(b2, { heading: 'Twelve years of fieldwork' })
  Object.assign(b2, { subtitle: 'Small numbers on purpose: we take six projects a year.' })
  const b3 = document.createElement('us-team-grid')
  Object.assign(b3, { title: 'The whole studio' })
  Object.assign(b3, { members: team })
  Object.assign(b3, { subtitle: 'No juniors on your project and nobody you won’t meet.' })
  const b4 = document.createElement('us-logos-cycle')
  Object.assign(b4, { logos: clients })
  Object.assign(b4, { heading: 'Recent fieldwork for' })
  const b5 = document.createElement('us-contact-form')
  Object.assign(b5, { title: 'Tell us what you’re trying to learn' })
  Object.assign(b5, { subtitle: 'A paragraph is plenty. Imogen reads every message herself.' })
  Object.assign(b5, { details: contact })
  const b6 = document.createElement('us-footer-columns')
  Object.assign(b6, { brand: 'Fieldnote' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { tagline: 'Research studio, London and anywhere with a train station.' })
  Object.assign(b6, { legal: '© 2026 Fieldnote Research Ltd.' })
  Object.assign(b6, { social: ['LinkedIn', 'Instagram'] })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
