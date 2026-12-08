// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCtaEmail, type CtaEmailElement } from '@registry/web/cta-email'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineCtaEmail()

  const el = document.createElement('uv-cta-email') as CtaEmailElement
  const apply = () => {
    el.title = 'Be first to try uiverse Pro'
    el.subtitle = 'New WebGL scenes and blocks every month. No spam, unsubscribe any time.'
  }
  apply()
  el.addEventListener('subscribe', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Subscribed ${e.email}`)
  })
  root.append(el)
}
