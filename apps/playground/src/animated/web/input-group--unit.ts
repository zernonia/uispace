// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineInputGroup, type InputGroupElement } from '@registry/web/input-group'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineInputGroup()

  const el = document.createElement('us-input-group') as InputGroupElement
  el.innerHTML = "<span slot=\"suffix\">px</span>"
  const apply = () => {
    el.placeholder = '1200'
    el.type = 'number'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Width: ${e.value}px`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<small class=\"scene-eyebrow\">Canvas width</small><i data-demo-here></i><p class=\"scene-hint\">Between 320 and 3840 pixels.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
