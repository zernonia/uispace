// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineApiKey, type ApiKeyElement } from '@registry/web/api-key'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineApiKey()

  const el = document.createElement('us-api-key') as ApiKeyElement
  const apply = () => {
    el.value = 'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'
    el.name = 'Production key'
    el.created = 'Created 12 Mar 2026 · used 2 minutes ago'
  }
  apply()

  el.addEventListener('rotate', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Rolled a new key')
  })
  el.addEventListener('copy', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Copied the key')
  })
  root.append(el)
}
