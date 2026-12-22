// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroRotating } from '@registry/web/hero-rotating'
import { defineFeaturesTabs } from '@registry/web/features-tabs'
import { defineTeamMembers } from '@registry/web/team-members'
import { defineCareersList } from '@registry/web/careers-list'
import { defineBlogFeatured } from '@registry/web/blog-featured'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineSynthTerrain } from '@registry-pro/web/synth-terrain'
import { defineVoxelWave } from '@registry/web/voxel-wave'
import { crew, devlog, footer, games, roles, words, themeStyle } from '../template-content/game-studio'

// Indie game studio: Pixel Forge, a four-person game studio: a synthwave terrain hero with a rotating word, games in tabs, flip-card team, open roles, the devlog and a newsletter over a wave of voxels.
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
  main.dataset.template = 'game-studio'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroRotating()
  defineFeaturesTabs()
  defineTeamMembers()
  defineCareersList()
  defineBlogFeatured()
  defineFooterNewsletter()
  defineSynthTerrain()
  defineVoxelWave()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'PIXEL FORGE' })
  Object.assign(b0, { links: [{ id: 'games', label: 'Games' }, { id: 'devlog', label: 'Devlog' }, { id: 'jobs', label: 'Jobs' }] })
  Object.assign(b0, { value: 'games' })
  Object.assign(b0, { cta: 'Wishlist Neon Drift' })
  const b1 = document.createElement('us-hero-rotating')
  Object.assign(b1, { title: 'We make games that are' })
  Object.assign(b1, { words: words })
  Object.assign(b1, { subtitle: 'Four people, three games, one very old office in Lisbon. Neon Drift is coming to Steam and Switch in March.' })
  Object.assign(b1, { secondary: 'Watch the trailer' })
  Object.assign(b1, { primary: 'Wishlist on Steam' })
  const s1 = document.createElement('us-synth-terrain')

  const b2 = document.createElement('us-features-tabs')
  Object.assign(b2, { title: 'Our games' })
  Object.assign(b2, { subtitle: 'Pick one or let them play.' })
  Object.assign(b2, { items: games })
  const b3 = document.createElement('us-team-members')
  Object.assign(b3, { heading: 'The whole studio' })
  Object.assign(b3, { subheading: 'Tap a card to meet us.' })
  Object.assign(b3, { people: crew })
  const b4 = document.createElement('us-careers-list')
  Object.assign(b4, { heading: 'Make games with us' })
  Object.assign(b4, { subheading: 'Remote-friendly, four-day weeks, no crunch. Ever.' })
  Object.assign(b4, { jobs: roles })
  const b5 = document.createElement('us-blog-featured')
  Object.assign(b5, { heading: 'Devlog' })
  Object.assign(b5, { subheading: 'How the games get made, warts and all.' })
  Object.assign(b5, { posts: devlog })
  const b6 = document.createElement('us-footer-newsletter')
  Object.assign(b6, { brand: 'Pixel Forge' })
  Object.assign(b6, { tagline: 'Small studio, strange games.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { note: 'Lisbon, Portugal' })
  Object.assign(b6, { heading: 'Get the monthly drop' })
  Object.assign(b6, { text: 'New components, blocks and the stories behind them. One email a month.' })
  const s6 = document.createElement('us-voxel-wave')
  Object.assign(s6, { speed: 0.7 })
  main.append(section(b0), section(b1, s1, 'synth-terrain'), section(b2), section(b3), section(b4), section(b5), section(b6, s6, 'voxel-wave'))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
