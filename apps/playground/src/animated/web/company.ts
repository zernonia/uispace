// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { mount as B0 } from './navbar'
import { mount as B1 } from './hero-split'
import { mount as B2 } from './stats-counters'
import { mount as B3 } from './team-grid'
import { mount as B4 } from './logos-cycle'
import { mount as B5 } from './contact-form'
import { mount as B6 } from './footer-columns'

export function mount(root: HTMLElement) {
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  root.append(page)
  for (const m of [B0, B1, B2, B3, B4, B5, B6]) {
    const part = document.createElement('div')
    page.append(part)
    m(part)
  }
}
