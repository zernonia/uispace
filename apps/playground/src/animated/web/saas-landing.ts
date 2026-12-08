// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { mount as B0 } from './banner-announcement'
import { mount as B1 } from './navbar'
import { mount as B2 } from './hero-rotating'
import { mount as B3 } from './logos-marquee'
import { mount as B4 } from './features-tabs'
import { mount as B5 } from './stats-cards'
import { mount as B6 } from './testimonials-carousel'
import { mount as B7 } from './pricing-toggle'
import { mount as B8 } from './faq-split'
import { mount as B9 } from './cta-banner'
import { mount as B10 } from './footer-columns'

export function mount(root: HTMLElement) {
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  root.append(page)
  for (const m of [B0, B1, B2, B3, B4, B5, B6, B7, B8, B9, B10]) {
    const part = document.createElement('div')
    page.append(part)
    m(part)
  }
}
