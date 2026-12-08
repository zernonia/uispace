import { defineNavbar } from './components/uiverse/navbar'
import { defineHeroSplit } from './components/uiverse/hero-split'
import { defineStatsCounters } from './components/uiverse/stats-counters'
import { defineTeamGrid } from './components/uiverse/team-grid'
import { defineLogosCycle } from './components/uiverse/logos-cycle'
import { defineContactForm } from './components/uiverse/contact-form'
import { defineFooterColumns } from './components/uiverse/footer-columns'
import { contactDetails, footerColumns, heroPoints, logoNames, navLinks, statList, teamMembers } from './content'

// Company and team: An about page: split hero, numbers that count up, the team, customer logos, a contact form and the footer.
export function mountCompanyPage(root: HTMLElement) {
  const main = document.createElement('main')
  defineNavbar()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Acme' })
  Object.assign(b0, { links: navLinks })
  Object.assign(b0, { value: 'product' })
  Object.assign(b0, { cta: 'Get started' })
  defineHeroSplit()
  const b1 = document.createElement('uv-hero-split')
  Object.assign(b1, { title: 'Ship the interface your product deserves' })
  Object.assign(b1, { subtitle: 'Copy a block, keep the motion. Every piece works in six frameworks.' })
  Object.assign(b1, { points: heroPoints })
  Object.assign(b1, { cta: 'Start building' })
  defineStatsCounters()
  const b2 = document.createElement('uv-stats-counters')
  Object.assign(b2, { heading: 'Numbers that matter' })
  Object.assign(b2, { subtitle: 'What teams see in their first quarter.' })
  Object.assign(b2, { items: statList })
  defineTeamGrid()
  const b3 = document.createElement('uv-team-grid')
  Object.assign(b3, { title: 'Meet the team' })
  Object.assign(b3, { subtitle: 'A small team that sweats the details.' })
  Object.assign(b3, { members: teamMembers })
  defineLogosCycle()
  const b4 = document.createElement('uv-logos-cycle')
  Object.assign(b4, { heading: 'Trusted by teams at' })
  Object.assign(b4, { logos: logoNames })
  defineContactForm()
  const b5 = document.createElement('uv-contact-form')
  Object.assign(b5, { title: 'Talk to us' })
  Object.assign(b5, { subtitle: 'Questions about Pro, licences or a custom component? We’re happy to help.' })
  Object.assign(b5, { details: contactDetails })
  defineFooterColumns()
  const b6 = document.createElement('uv-footer-columns')
  Object.assign(b6, { brand: 'Acme' })
  Object.assign(b6, { tagline: 'Interfaces that move the way people expect.' })
  Object.assign(b6, { columns: footerColumns })
  Object.assign(b6, { legal: '© 2026 Acme Inc. All rights reserved.' })
  main.append(b0, b1, b2, b3, b4, b5, b6)
  root.append(main)
}
