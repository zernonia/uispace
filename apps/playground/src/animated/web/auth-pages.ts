// Generated from registry/templates.mjs: edit it, then run `pnpm generate`.
import { mount as B0 } from './login-card'
import { mount as B1 } from './signup-steps'
import { mount as B2 } from './not-found'
import { mount as B3 } from './cookie-consent'

export function mount(root: HTMLElement) {
  const page = document.createElement('div')
  page.dataset.slot = 'template-page'
  root.append(page)
  for (const m of [B0, B1, B2, B3]) {
    const part = document.createElement('div')
    page.append(part)
    m(part)
  }
}
