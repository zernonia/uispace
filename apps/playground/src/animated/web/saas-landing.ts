// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { defineBannerAnnouncement } from '@registry/web/banner-announcement'
import { defineNavbar } from '@registry/web/navbar'
import { defineHeroProduct } from '@registry/web/hero-product'
import { defineLogosMarquee } from '@registry/web/logos-marquee'
import { defineFeaturesShowcase } from '@registry/web/features-showcase'
import { defineBentoProduct } from '@registry/web/bento-product'
import { defineTestimonialsGrid } from '@registry/web/testimonials-grid'
import { definePricingToggle } from '@registry/web/pricing-toggle'
import { defineFaqSplit } from '@registry/web/faq-split'
import { defineCtaBanner } from '@registry/web/cta-banner'
import { defineFooterColumns } from '@registry/web/footer-columns'
import { app, bento, faqs, footer, nav, plans, reviews, showcase, studios, themeStyle } from '../template-content/saas-landing'

// SaaS landing page: Tally, invoicing for small studios: a hero with the real app in it, features whose screens slide in, a bento of live product moments, reviews, pricing and FAQ, framed by hairline layout guides.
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
  main.dataset.template = 'saas-landing'
  main.dataset.uvScheme = 'light'
  main.dataset.templateLook = 'guides'
  main.setAttribute('style', themeStyle)
  defineBannerAnnouncement()
  defineNavbar()
  defineHeroProduct()
  defineLogosMarquee()
  defineFeaturesShowcase()
  defineBentoProduct()
  defineTestimonialsGrid()
  definePricingToggle()
  defineFaqSplit()
  defineCtaBanner()
  defineFooterColumns()
  const b0 = document.createElement('uv-banner-announcement')
  Object.assign(b0, { tag: 'New' })
  Object.assign(b0, { text: 'Bank matching now handles split payments.' })
  Object.assign(b0, { link: 'Read how' })
  const b1 = document.createElement('uv-navbar')
  Object.assign(b1, { brand: 'Tally' })
  Object.assign(b1, { links: nav })
  Object.assign(b1, { value: 'product' })
  Object.assign(b1, { cta: 'Start free' })
  const b2 = document.createElement('uv-hero-product')
  Object.assign(b2, { badge: 'Invoices now chase themselves' })
  Object.assign(b2, { title: 'Get paid before the coffee gets cold' })
  Object.assign(b2, { highlight: 'coffee gets cold' })
  Object.assign(b2, { subtitle: 'Tally sends the invoice, nudges the client on day three and matches the payment when it lands, so the studio can get back to the work.' })
  Object.assign(b2, { primary: 'Start a free month' })
  Object.assign(b2, { secondary: 'See it in 90 seconds' })
  Object.assign(b2, { note: 'No card needed. Leave by deleting your account.' })
  Object.assign(b2, { app: app })
  const b3 = document.createElement('uv-logos-marquee')
  Object.assign(b3, { heading: '2,400 studios send their invoices with Tally' })
  Object.assign(b3, { logos: studios })
  const b4 = document.createElement('uv-features-showcase')
  Object.assign(b4, { eyebrow: 'Inside Tally' })
  Object.assign(b4, { title: 'Everything between “sent” and “paid”' })
  Object.assign(b4, { subtitle: 'Four screens you will actually use. The rest of the app stays out of your way.' })
  Object.assign(b4, { items: showcase })
  const b5 = document.createElement('uv-bento-product')
  Object.assign(b5, { eyebrow: 'Why studios switch' })
  Object.assign(b5, { title: 'Less admin. Same clients, fewer awkward emails.' })
  Object.assign(b5, { cards: bento })
  const b6 = document.createElement('uv-testimonials-grid')
  Object.assign(b6, { title: 'Studios that stopped chasing' })
  Object.assign(b6, { subtitle: 'From one-person illustration studios to twelve-seat agencies.' })
  Object.assign(b6, { items: reviews })
  const b7 = document.createElement('uv-pricing-toggle')
  Object.assign(b7, { title: 'Priced like a tool, not a tax' })
  Object.assign(b7, { subtitle: 'Free for your first five invoices a month. No fees on bank transfers, ever.' })
  Object.assign(b7, { plans: plans })
  const b8 = document.createElement('uv-faq-split')
  Object.assign(b8, { title: 'Before you switch' })
  Object.assign(b8, { subtitle: 'Still unsure? Email hello@tally.studio and a person who builds Tally will answer.' })
  Object.assign(b8, { items: faqs })
  const b9 = document.createElement('uv-cta-banner')
  Object.assign(b9, { title: 'Send your next invoice from Tally' })
  Object.assign(b9, { subtitle: 'Import your clients in two minutes. Your first month on Studio is on us.' })
  Object.assign(b9, { primary: 'Start a free month' })
  Object.assign(b9, { secondary: 'Book a walkthrough' })
  const b10 = document.createElement('uv-footer-columns')
  Object.assign(b10, { brand: 'Tally' })
  Object.assign(b10, { tagline: 'Invoicing for studios who would rather be making things.' })
  Object.assign(b10, { columns: footer })
  Object.assign(b10, { legal: '© 2026 Tally Labs Ltd. Made in Bristol.' })
  main.append(section(b0), section(b1), section(b2), section(b3), section(b4), section(b5), section(b6), section(b7), section(b8), section(b9), section(b10))
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  page.append(main)
  root.append(page)
}
