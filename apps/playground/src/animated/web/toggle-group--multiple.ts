// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineToggleGroup, type ToggleGroupElement } from '@registry/web/toggle-group'
import { log } from '../../components/web/log'
import { alignOptions, styleOptions } from '../items'

export function mount(root: HTMLElement) {
  defineToggleGroup()

  const el = document.createElement('us-toggle-group') as ToggleGroupElement
  const apply = () => {
    el.items = styleOptions
    el.value = ['bold', 'italic']
    el.multiple = true
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Style: ${e.value.join(", ")}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-editor"
  scene.innerHTML = "<p class=\"scene-text\">The quick brown fox jumps over the lazy dog, then files a bug about the dog.</p><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
