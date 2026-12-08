import { defineNavbar } from './components/uiverse/navbar'
import { defineBlogGrid } from './components/uiverse/blog-grid'
import { defineChangelogTimeline } from './components/uiverse/changelog-timeline'
import { defineCtaEmail } from './components/uiverse/cta-email'
import { defineFooterColumns } from './components/uiverse/footer-columns'
import { footerColumns, navLinks, posts, releases } from './content'

// Blog and changelog: A content hub: the blog with category filters, a changelog that fills as you scroll, a newsletter sign-up and the footer.
export function mountBlogAndChangelogPage(root: HTMLElement) {
  const main = document.createElement('main')
  defineNavbar()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Acme' })
  Object.assign(b0, { links: navLinks })
  Object.assign(b0, { value: 'product' })
  Object.assign(b0, { cta: 'Get started' })
  defineBlogGrid()
  const b1 = document.createElement('uv-blog-grid')
  Object.assign(b1, { title: 'From the blog' })
  Object.assign(b1, { subtitle: 'Notes on motion, physics and shipping components to six frameworks.' })
  Object.assign(b1, { posts: posts })
  defineChangelogTimeline()
  const b2 = document.createElement('uv-changelog-timeline')
  Object.assign(b2, { title: 'Changelog' })
  Object.assign(b2, { subtitle: 'New components, fixes and improvements, every week.' })
  Object.assign(b2, { items: releases })
  defineCtaEmail()
  const b3 = document.createElement('uv-cta-email')
  Object.assign(b3, { title: 'Be first to try uiverse Pro' })
  Object.assign(b3, { subtitle: 'New WebGL scenes and blocks every month. No spam, unsubscribe any time.' })
  defineFooterColumns()
  const b4 = document.createElement('uv-footer-columns')
  Object.assign(b4, { brand: 'Acme' })
  Object.assign(b4, { tagline: 'Interfaces that move the way people expect.' })
  Object.assign(b4, { columns: footerColumns })
  Object.assign(b4, { legal: '© 2026 Acme Inc. All rights reserved.' })
  main.append(b0, b1, b2, b3, b4)
  root.append(main)
}
