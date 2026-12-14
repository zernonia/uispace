// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineLoginCard, type LoginCardElement } from '@registry/web/login-card'
import { log } from '../../components/web/log'
import { loginProviders } from '../items'

export function mount(root: HTMLElement) {
  defineLoginCard()

  const el = document.createElement('us-login-card') as LoginCardElement
  const apply = () => {
    el.providers = loginProviders
  }
  apply()

  el.addEventListener('login', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Signing in ${e.email}`)
  })
  el.addEventListener('provider', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Continue with ${e.provider}`)
  })
  root.append(el)
}
