// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineKbd, type KbdElement } from '@registry/web/kbd'

export function mount(root: HTMLElement) {
  defineKbd()

  const el = document.createElement('us-kbd') as KbdElement
  const apply = () => {
    el.keys = ['ctrl', 'alt', 'delete']
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-keys"
  scene.innerHTML = "<p><span>New file</span><span class=\"scene-kbd\">⌘ N</span></p><p><span>Save all</span><span class=\"scene-kbd\">⌘ ⌥ S</span></p><span class=\"scene-label\">Search everything</span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
