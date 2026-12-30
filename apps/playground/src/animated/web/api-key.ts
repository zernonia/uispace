// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineApiKey, type ApiKeyElement } from '@registry/web/api-key'
import { log } from '../../components/web/log'
import { keyFromServer } from '../items'

export function mount(root: HTMLElement) {
  defineApiKey()
  let key = 'sk_live_51Hq8Xk2mVZr7TbN4cWp9eLdQ'
  const el = document.createElement('us-api-key') as ApiKeyElement
  const apply = () => {
    el.value = key
    el.name = 'Production key'
    el.created = 'Created 12 Mar 2026 · used 2 minutes ago'
  }
  apply()

  el.addEventListener('rotate', (event) => {
    const e = (event as CustomEvent).detail
    key = keyFromServer(e.previous)
    apply()
    log(root, 'Rolled a new key')
  })
  el.addEventListener('copy', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Copied the key')
  })
  root.append(el)
}
