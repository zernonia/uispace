// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineStatsCounters } from '@registry/web/stats-counters'
import { defineFeaturesSteps } from '@registry/web/features-steps'
import { defineEventsList } from '@registry/web/events-list'
import { defineTeamGrid } from '@registry/web/team-grid'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineOcean } from '@registry-pro/web/ocean'
import { defineJellyfish } from '@registry-pro/web/jellyfish'
import { cleanups, crew, footer, how, impact, nav, themeStyle } from '../template-content/ocean-charity'

// Ocean charity: Tidewater, saving reefs and beaches: a sea-blue page that opens on rolling ocean, impact numbers counting up, three steps, clean-ups to join, the team and a call to give over drifting jellyfish.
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
  main.dataset.template = 'ocean-charity'
  main.dataset.uvScheme = 'light'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineStatsCounters()
  defineFeaturesSteps()
  defineEventsList()
  defineTeamGrid()
  defineCtaBanner()
  defineFooterNewsletter()
  defineOcean()
  defineJellyfish()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Tidewater' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'work' })
  Object.assign(b0, { cta: 'Donate' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: '1,840 tonnes of plastic out of the sea' })
  Object.assign(b1, { title: 'The ocean is worth the weekend' })
  Object.assign(b1, { subtitle: 'Tidewater cleans beaches, replants reefs and helps fishing towns protect their own water. Ninety-one pence of every pound goes to the sea.' })
  Object.assign(b1, { primary: 'Give monthly' })
  Object.assign(b1, { secondary: 'Join a clean-up' })
  const s1 = document.createElement('uv-ocean')
  Object.assign(s1, { speed: 0.6 })
  const b2 = document.createElement('uv-stats-counters')
  Object.assign(b2, { heading: 'This year, together' })
  Object.assign(b2, { subtitle: 'Counted by volunteers, checked by scientists.' })
  Object.assign(b2, { items: impact })
  const b3 = document.createElement('uv-features-steps')
  Object.assign(b3, { title: 'How we work' })
  Object.assign(b3, { subtitle: 'Three things, every week, in nine countries.' })
  Object.assign(b3, { items: how })
  const b4 = document.createElement('uv-events-list')
  Object.assign(b4, { heading: 'Join a clean-up' })
  Object.assign(b4, { subheading: 'Gloves, bags and tea provided.' })
  Object.assign(b4, { events: cleanups })
  const b5 = document.createElement('uv-team-grid')
  Object.assign(b5, { title: 'The crew' })
  Object.assign(b5, { subtitle: 'Twelve staff and twelve thousand volunteers.' })
  Object.assign(b5, { members: crew })
  const b6 = document.createElement('uv-cta-banner')
  Object.assign(b6, { title: 'Ten pounds a month replants a square metre of reef' })
  Object.assign(b6, { subtitle: 'Cancel any time. We send a photo of your reef every spring.' })
  Object.assign(b6, { primary: 'Give monthly' })
  Object.assign(b6, { secondary: 'Give once' })
  const s6 = document.createElement('uv-jellyfish')

  const b7 = document.createElement('uv-footer-newsletter')
  Object.assign(b7, { brand: 'Tidewater' })
  Object.assign(b7, { tagline: 'For the sea.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Registered charity in England and Wales' })
  main.append(section(b0), section(b1, s1, 'ocean'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'jellyfish'), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
