// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroNotes } from '@registry/web/hero-notes'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineTeamGrid } from '@registry/web/team-grid'
import { defineLogosCycle } from '@registry/web/logos-cycle'
import { defineContactForm } from '@registry/web/contact-form'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { clients, contact, findings, footer, nav, notes, numbers, team, work, themeStyle } from '../template-content/company'

// Company and team: Fieldnote, a research studio: a table of scattered notes that sorts itself into findings, three pieces of work told with photos, the numbers, the four people and one way to start a project.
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
  defineHeroNotes()
  defineFeaturesAlternating()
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
  const b1 = document.createElement('us-hero-notes')
  Object.assign(b1, { heading: 'We go and ask' })
  Object.assign(b1, { notes: notes })
  Object.assign(b1, { findings: findings })
  Object.assign(b1, { subheading: 'Fieldnote sits with your users in their kitchens, clinics and depots, then turns four hundred notes into the three things you should build.' })
  Object.assign(b1, { primary: 'Start a project' })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { items: work })
  Object.assign(b2, { heading: 'What we found when we asked' })
  const b3 = document.createElement('us-stats-counters')
  Object.assign(b3, { items: numbers })
  Object.assign(b3, { heading: 'Twelve years of fieldwork' })
  Object.assign(b3, { subtitle: 'Small numbers on purpose: we take six projects a year.' })
  const b4 = document.createElement('us-team-grid')
  Object.assign(b4, { title: 'The whole studio' })
  Object.assign(b4, { members: team })
  Object.assign(b4, { subtitle: 'No juniors on your project and nobody you won’t meet.' })
  const b5 = document.createElement('us-logos-cycle')
  Object.assign(b5, { logos: clients })
  Object.assign(b5, { heading: 'Recent fieldwork for' })
  const b6 = document.createElement('us-contact-form')
  Object.assign(b6, { title: 'Tell us what you’re trying to learn' })
  Object.assign(b6, { subtitle: 'A paragraph is plenty. Imogen reads every message herself.' })
  Object.assign(b6, { details: contact })
  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'Fieldnote' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { tagline: 'Research studio, London and anywhere with a train station.' })
  Object.assign(b7, { legal: '© 2026 Fieldnote Research Ltd.' })
  Object.assign(b7, { social: ['LinkedIn', 'Instagram'] })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
