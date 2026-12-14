// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCookieConsent, type CookieConsentElement } from '@registry/web/cookie-consent'
import { log } from '../../components/web/log'
import { cookieKinds } from '../items'

export function mount(root: HTMLElement) {
  defineCookieConsent()

  const el = document.createElement('us-cookie-consent') as CookieConsentElement
  const apply = () => {
    el.title = 'We use cookies'
    el.text = 'Some keep the site working; others help us understand what people use. You choose which.'
    el.kinds = cookieKinds
  }
  apply()

  el.addEventListener('decide', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Accepted ${e.accepted.join(", ") || "none"}`)
  })
  root.append(el)
}
