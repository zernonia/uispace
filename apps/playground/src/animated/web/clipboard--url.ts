// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineClipboard, type ClipboardElement } from '@registry/web/clipboard'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineClipboard()

  const el = document.createElement('us-clipboard') as ClipboardElement
  const apply = () => {
    el.value = 'https://uispace.dev'
  }
  apply()

  el.addEventListener('copied', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Copied “${e.value}”`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<small class=\"scene-eyebrow\">Share</small><b>Send this page to a friend</b><i data-demo-here></i><p class=\"scene-hint\">Anyone with the link can open it.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
