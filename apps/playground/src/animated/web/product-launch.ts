// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { mount as B0 } from './banner-announcement'
import { mount as B1 } from './navbar'
import { mount as B2 } from './hero-centered'
import { mount as B3 } from './cta-countdown'
import { mount as B4 } from './features-alternating'
import { mount as B5 } from './testimonials-marquee'
import { mount as B6 } from './faq-search'
import { mount as B7 } from './footer-columns'

export function mount(root: HTMLElement) {
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  root.append(page)
  for (const m of [B0, B1, B2, B3, B4, B5, B6, B7]) {
    const part = document.createElement('div')
    page.append(part)
    m(part)
  }
}
