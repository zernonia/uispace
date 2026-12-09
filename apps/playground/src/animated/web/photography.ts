// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroCentered } from '@registry/web/hero-centered'
import { defineBlogFeatured } from '@registry/web/blog-featured'
import { defineFeaturesBento } from '@registry/web/features-bento'
import { defineTestimonialsCarousel } from '@registry/web/testimonials-carousel'
import { defineContactSplit } from '@registry/web/contact-split'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { defineHorizonSun } from '@registry-pro/web/horizon-sun'
import { definePaperBoat } from '@registry-pro/web/paper-boat'
import { footer, nav, offers, stories, ways, words, themeStyle } from '../template-content/photography'

// Photographer portfolio: Afterlight, a landscape photographer: a dusky serif page opening on a low sun over water, stories with a featured cover, prints and workshops in a bento, kind words and a contact half beside a paper boat in the rain.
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
  main.dataset.template = 'photography'
  main.dataset.uvScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroCentered()
  defineBlogFeatured()
  defineFeaturesBento()
  defineTestimonialsCarousel()
  defineContactSplit()
  defineFooterColumns()
  defineHorizonSun()
  definePaperBoat()
  const b0 = document.createElement('uv-navbar')
  Object.assign(b0, { brand: 'Afterlight' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'stories' })
  Object.assign(b0, { cta: 'Shop prints' })
  const b1 = document.createElement('uv-hero-centered')
  Object.assign(b1, { badge: 'New print edition: Skye, November' })
  Object.assign(b1, { title: 'I wait for the light so you do not have to' })
  Object.assign(b1, { subtitle: 'Elin Hart photographs the north of Scotland and Norway, mostly at the edges of the day. Prints, books and small workshops.' })
  Object.assign(b1, { primary: 'See the stories' })
  Object.assign(b1, { secondary: 'Shop prints' })
  const s1 = document.createElement('uv-horizon-sun')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('uv-blog-featured')
  Object.assign(b2, { heading: 'Stories' })
  Object.assign(b2, { subheading: 'Where the pictures came from.' })
  Object.assign(b2, { posts: stories })
  const b3 = document.createElement('uv-features-bento')
  Object.assign(b3, { title: 'Prints, workshops and commissions' })
  Object.assign(b3, { subtitle: 'Ways to take the light home.' })
  Object.assign(b3, { items: offers })
  const b4 = document.createElement('uv-testimonials-carousel')
  Object.assign(b4, { heading: 'Kind words' })
  Object.assign(b4, { items: words })
  const b5 = document.createElement('uv-contact-split')
  Object.assign(b5, { heading: 'Commissions and questions' })
  Object.assign(b5, { subheading: 'Hotels, books, albums and the occasional wedding on a hill.' })
  Object.assign(b5, { ways: ways })
  Object.assign(b5, { city: 'Isle of Skye' })
  Object.assign(b5, { topics: ['Prints', 'Workshop', 'Commission', 'Licensing'] })
  const s5 = document.createElement('uv-paper-boat')
  Object.assign(s5, { speed: 0.6 })
  const b6 = document.createElement('uv-footer-columns')
  Object.assign(b6, { brand: 'Afterlight' })
  Object.assign(b6, { tagline: 'Landscape photography from the far north.' })
  Object.assign(b6, { columns: footer })
  Object.assign(b6, { legal: '© 2026 Elin Hart. All photographs reserved.' })
  main.append(section(b0), section(b1, s1, 'horizon-sun'), section(b2), section(b3), section(b4), section(b5, s5, 'paper-boat'), section(b6))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
