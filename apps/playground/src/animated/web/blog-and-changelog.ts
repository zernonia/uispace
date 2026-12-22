// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineBlogFeatured } from '@registry/web/blog-featured'
import { defineBlogGrid } from '@registry/web/blog-grid'
import { defineChangelogTimeline } from '@registry/web/changelog-timeline'
import { defineCtaEmail } from '@registry/web/cta-email'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { footer, lead, nav, posts, releases, themeStyle } from '../template-content/blog-and-changelog'

// Blog and changelog: Sidequest, a level editor for indie games: a dark violet content hub with a lead story, a filtered grid whose covers are little pixel levels, a changelog that fills as you scroll and one email per release.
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
  main.dataset.template = 'blog-and-changelog'
  main.dataset.usScheme = 'dark'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineBlogFeatured()
  defineBlogGrid()
  defineChangelogTimeline()
  defineCtaEmail()
  defineFooterColumns()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Sidequest' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'blog' })
  Object.assign(b0, { cta: 'Open the editor' })
  const b1 = document.createElement('us-blog-featured')
  Object.assign(b1, { heading: 'Notes from the editor' })
  Object.assign(b1, { posts: lead })
  Object.assign(b1, { subheading: 'How we build Sidequest, and what people build with it.' })
  const b2 = document.createElement('us-blog-grid')
  Object.assign(b2, { title: 'More to read' })
  Object.assign(b2, { posts: posts })
  const b3 = document.createElement('us-changelog-timeline')
  Object.assign(b3, { title: 'Changelog' })
  Object.assign(b3, { items: releases })
  Object.assign(b3, { subtitle: 'Every release since the rewrite. Subscribe below to get them by email.' })
  const b4 = document.createElement('us-cta-email')
  Object.assign(b4, { title: 'One email per release' })
  Object.assign(b4, { subtitle: 'Patch notes and the best levels of the month. Nothing else.' })
  Object.assign(b4, { placeholder: 'player@one.com' })
  Object.assign(b4, { button: 'Subscribe' })
  const b5 = document.createElement('us-footer-columns')
  Object.assign(b5, { brand: 'Sidequest' })
  Object.assign(b5, { columns: footer })
  Object.assign(b5, { tagline: 'A level editor for people who finish games.' })
  Object.assign(b5, { legal: '© 2026 Sidequest Games AB' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
