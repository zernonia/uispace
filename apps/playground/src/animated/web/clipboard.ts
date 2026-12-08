// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineClipboard, type ClipboardElement } from '@registry/web/clipboard'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineClipboard()

  const el = document.createElement('uv-clipboard') as ClipboardElement
  const apply = () => {
    el.value = 'pnpm add @uiverse/react'
  }
  apply()
  el.addEventListener('copied', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Copied “${e.value}”`)
  })
  root.append(el)
}
