// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroRotating } from '@registry/web/hero-rotating'
import { defineProductGrid } from '@registry/web/product-grid'
import { definePodcastEpisodes } from '@registry/web/podcast-episodes'
import { defineEventsList } from '@registry/web/events-list'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineTestimonialsMarquee } from '@registry/web/testimonials-marquee'
import { defineFooterNewsletter } from '@registry/web/footer-newsletter'
import { defineDitherGradient } from '@registry-pro/web/dither-gradient'
import { defineVinylPlayer } from '@registry-pro/web/vinyl-player'
import { footer, gigs, nav, records, sessions, voices, words, themeStyle } from '../template-content/record-store'

// Record store: Groove, an independent record shop: a dithered gradient behind a rotating genre, the new arrivals, Sunday listening sessions, in-store gigs, a banner with a record spinning behind it and the regulars.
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
  main.dataset.template = 'record-store'
  main.dataset.usScheme = 'dark'
  main.setAttribute('style', themeStyle)
  defineNavbar()
  defineHeroRotating()
  defineProductGrid()
  definePodcastEpisodes()
  defineEventsList()
  defineCtaBanner()
  defineTestimonialsMarquee()
  defineFooterNewsletter()
  defineDitherGradient()
  defineVinylPlayer()
  const b0 = document.createElement('us-navbar')
  Object.assign(b0, { brand: 'Groove' })
  Object.assign(b0, { links: nav })
  Object.assign(b0, { value: 'records' })
  Object.assign(b0, { cta: 'Sell us records' })
  const b1 = document.createElement('us-hero-rotating')
  Object.assign(b1, { title: 'Thirty thousand records of' })
  Object.assign(b1, { words: words })
  Object.assign(b1, { subtitle: 'An independent record shop in Leeds since 1994: new and second-hand vinyl, staff picks and gigs in the back room.' })
  Object.assign(b1, { secondary: 'This week’s gig' })
  Object.assign(b1, { primary: 'Shop new arrivals' })
  const s1 = document.createElement('us-dither-gradient')
  Object.assign(s1, { speed: 0.5 })
  const b2 = document.createElement('us-product-grid')
  Object.assign(b2, { heading: 'New in this week' })
  Object.assign(b2, { subheading: 'Picked by the people behind the counter.' })
  Object.assign(b2, { items: records })
  Object.assign(b2, { currency: 'GBP' })
  const b3 = document.createElement('us-podcast-episodes')
  Object.assign(b3, { show: 'Sunday sessions' })
  Object.assign(b3, { heading: 'From the back room' })
  Object.assign(b3, { episodes: sessions })
  const b4 = document.createElement('us-events-list')
  Object.assign(b4, { heading: 'In-store' })
  Object.assign(b4, { subheading: 'Gigs, fairs and a listening club.' })
  Object.assign(b4, { events: gigs })
  const b5 = document.createElement('us-cta-banner')
  Object.assign(b5, { title: 'Drop the needle' })
  Object.assign(b5, { subtitle: 'Bring a stack of records you are done with; leave with credit and something new.' })
  Object.assign(b5, { primary: 'Sell us records' })
  Object.assign(b5, { secondary: 'Opening hours' })
  const s5 = document.createElement('us-vinyl-player')
  Object.assign(s5, { speed: 0.6 })
  const b6 = document.createElement('us-testimonials-marquee')
  Object.assign(b6, { title: 'Regulars' })
  Object.assign(b6, { items: voices })
  const b7 = document.createElement('us-footer-newsletter')
  Object.assign(b7, { brand: 'Groove' })
  Object.assign(b7, { tagline: 'Records since 1994.' })
  Object.assign(b7, { columns: footer })
  Object.assign(b7, { note: 'Call Lane, Leeds' })
  Object.assign(b7, { heading: 'Get the monthly drop' })
  Object.assign(b7, { text: 'New components, blocks and the stories behind them. One email a month.' })
  main.append(section(b0), section(b1, s1, 'dither-gradient'), section(b2), section(b3), section(b4), section(b5, s5, 'vinyl-player'), section(b6), section(b7))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
