// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { mount as B0 } from './navbar'
import { mount as B1 } from './hero-terminal'
import { mount as B2 } from './features-steps'
import { mount as B3 } from './features-bento'
import { mount as B4 } from './integrations-grid'
import { mount as B5 } from './pricing-slider'
import { mount as B6 } from './testimonials-grid'
import { mount as B7 } from './cta-email'
import { mount as B8 } from './footer-columns'

export function mount(root: HTMLElement) {
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  root.append(page)
  for (const m of [B0, B1, B2, B3, B4, B5, B6, B7, B8]) {
    const part = document.createElement('div')
    page.append(part)
    m(part)
  }
}
