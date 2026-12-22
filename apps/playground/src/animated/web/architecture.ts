// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineCaseStudy } from '@registry/web/case-study'
import { defineFeaturesList } from '@registry/web/features-list'
import { defineTeamMembers } from '@registry/web/team-members'
import { defineCareersList } from '@registry/web/careers-list'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineTopography } from '@registry/web/topography'
import { footer, nav, people, principles, results, roles, ways, themeStyle } from '../template-content/architecture'

// Architecture practice: Form & Field, architects in timber: a quiet grey serif page over moving contour lines, a project whose numbers count up, principles that open on hover, the people, open roles and a contact half.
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
  defineHeroCentered()
  defineCaseStudy()
  defineFeaturesList()
  defineTeamMembers()
  defineCareersList()
  defineContactSplit()
  defineFooterColumns()
  defineTopography()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Form & Field' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'projects' })
  Object.assign(b0, { cta: 'Start a project' })
  const b1 = document.createElement('us-hero-centered')
  Object.assign(b1, { title: 'Buildings that start with the ground' })
  Object.assign(b1, { badge: 'RIBA Stirling Prize shortlist 2026' })
  Object.assign(b1, { subtitle: 'We design homes, schools and workplaces in timber, after a year of walking the site. Then we come back to see how they are lived in.' })
  Object.assign(b1, { primary: 'See projects' })
  Object.assign(b1, { secondary: 'Our approach' })
  const s1 = document.createElement('us-topography')
  Object.assign(s1, { speed: 0.4 })
  const b2 = document.createElement('us-case-study')
  Object.assign(b2, { company: 'Larkhall Yard' })
  Object.assign(b2, { quote: 'A hundred and forty timber homes around a shared garden, built on a former bus depot without a single gas connection.' })
  Object.assign(b2, { author: 'Elsa Lind' })
  Object.assign(b2, { metrics: results })
  Object.assign(b2, { byline: 'Founding partner' })
  Object.assign(b2, { hue: 95 })
  const b3 = document.createElement('us-features-list')
  Object.assign(b3, { heading: 'How we work' })
  Object.assign(b3, { items: principles })
  Object.assign(b3, { subheading: 'Four habits we will not give up.' })
  Object.assign(b3, { eyebrow: 'Practice' })
  Object.assign(b3, { button: 'See a project’s first year' })
  const b4 = document.createElement('us-team-members')
  Object.assign(b4, { heading: 'Partners and associates' })
  Object.assign(b4, { people: people })
  Object.assign(b4, { subheading: 'Tap a card.' })
  const b5 = document.createElement('us-careers-list')
  Object.assign(b5, { heading: 'Join the practice' })
  Object.assign(b5, { jobs: roles })
  Object.assign(b5, { subheading: 'Four-day weeks and a studio with a garden.' })
  const b6 = document.createElement('us-contact-split')
  Object.assign(b6, { heading: 'Start with a walk' })
  Object.assign(b6, { ways: ways })
  Object.assign(b6, { subheading: 'Tell us about the site. The first visit is on us.' })
  Object.assign(b6, { topics: ['Housing', 'Schools', 'Workplace', 'Press'] })
  Object.assign(b6, { city: 'London' })
  const b7 = document.createElement('us-footer-columns')
  Object.assign(b7, { brand: 'Form & Field' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { tagline: 'Architecture in timber.' })
  Object.assign(b7, { legal: '© 2026 Form & Field Architects LLP' })
  Object.assign(b7, { social: ['Instagram', 'LinkedIn'] })
  main.append(section(b0), section(b1, s1, 'topography'), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
