// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineApiKey, type ApiKeyElement } from '@registry/web/api-key'
import { log } from '../../components/web/log'
import { keyFromServer } from '../items'

export function mount(root: HTMLElement) {
  defineApiKey()
  let key = 'sk_test_4eC39HqLyjWDarjtT1zdp7dc'
  const el = document.createElement('us-api-key') as ApiKeyElement
  const apply = () => {
    el.value = key
    el.name = 'Test key'
    el.created = 'Created today · never used'
    el.keyPrefix = 'sk_test_'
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
