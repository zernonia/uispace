// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroProjects } from '@registry/web/hero-projects'
import { defineFeaturesAlternating } from '@registry/web/features-alternating'
import { defineCaseStudy } from '@registry/web/case-study'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineTeamMembers } from '@registry/web/team-members'
import { defineCareersList } from '@registry/web/careers-list'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { footer, nav, people, principles, projects, results, roles, visits, ways, themeStyle } from '../template-content/architecture'

// Architecture practice: Form & Field, architects in timber: the projects themselves in the hero, each with a full-height photo, then a project’s first and fifth year, what it saved, four habits, the people, open roles and an invitation to walk the site.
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
  main.dataset.template = 'architecture'
  main.dataset.usScheme = 'light'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroProjects()
  defineFeaturesAlternating()
  defineCaseStudy()
  defineFeaturesList()
  defineTeamMembers()
  defineCareersList()
  defineContactSplit()
  defineFooterColumns()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Form & Field' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'projects' })
  Object.assign(b0, { cta: 'Start a project' })
  const b1 = document.createElement('us-hero-projects')
  Object.assign(b1, { heading: 'Buildings that start with the ground' })
  Object.assign(b1, { projects: projects })
  Object.assign(b1, { subheading: 'Homes, schools and shelters in timber, after a year of walking the site.' })
  Object.assign(b1, { primary: 'Start a project' })
  Object.assign(b1, { note: 'The first site walk is on us.' })
  const b2 = document.createElement('us-features-alternating')
  Object.assign(b2, { items: visits })
  const b3 = document.createElement('us-case-study')
  Object.assign(b3, { company: 'Larkhall Yard' })
  Object.assign(b3, { quote: 'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.' })
  Object.assign(b3, { author: 'Elsa Lind' })
  Object.assign(b3, { metrics: results })
  Object.assign(b3, { byline: 'Founding partner' })
  Object.assign(b3, { hue: 95 })
  const b4 = document.createElement('us-features-list')
  Object.assign(b4, { heading: 'How we work' })
  Object.assign(b4, { items: principles })
  Object.assign(b4, { subheading: 'Four habits we will not give up.' })
  Object.assign(b4, { eyebrow: 'Practice' })
  Object.assign(b4, { button: 'See a project’s first year' })
  const b5 = document.createElement('us-team-members')
  Object.assign(b5, { heading: 'Partners and associates' })
  Object.assign(b5, { people: people })
  Object.assign(b5, { subheading: 'Tap a card.' })
  const b6 = document.createElement('us-careers-list')
  Object.assign(b6, { heading: 'Join the practice' })
  Object.assign(b6, { jobs: roles })
  Object.assign(b6, { subheading: 'Four-day weeks and a studio with a garden.' })
  const b7 = document.createElement('us-contact-split')
  Object.assign(b7, { heading: 'Start with a walk' })
  Object.assign(b7, { ways: ways })
  Object.assign(b7, { subheading: 'Tell us about the site. The first visit is on us.' })
  Object.assign(b7, { topics: ['Housing', 'Schools', 'Workplace', 'Press'] })
  Object.assign(b7, { city: 'London' })
  const b8 = document.createElement('us-footer-columns')
  Object.assign(b8, { brand: 'Form & Field' })
  Object.assign(b8, { columns: footer })
  Object.assign(b8, { tagline: 'Architecture in timber.' })
  Object.assign(b8, { legal: '© 2026 Form & Field Architects LLP' })
  Object.assign(b8, { social: ['Instagram', 'LinkedIn'] })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7), section(b8))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
