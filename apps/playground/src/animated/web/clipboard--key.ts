// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineClipboard, type ClipboardElement } from '@registry/web/clipboard'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineClipboard()

  const el = document.createElement('uv-clipboard') as ClipboardElement
  const apply = () => {
    el.value = 'sk_live_7Q2K91XPv3'
  }
  apply()
  el.addEventListener('copied', (event) => {
    const e = (event as CustomEvent).detail
    log(root, 'Key copied')
  })
  root.append(el)
}
