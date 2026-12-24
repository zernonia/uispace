// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRadialMenu, type RadialMenuElement } from '@registry/web/radial-menu'
import { log } from '../../components/web/log'
import { actions, actionsMore } from '../items'

export function mount(root: HTMLElement) {
  defineRadialMenu()

  const el = document.createElement('us-radial-menu') as RadialMenuElement
  const apply = () => {
    el.items = actionsMore
  }
  apply()

  el.addEventListener('select', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.item.label}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-canvas scene-photo scene-photo-dusk"
  scene.innerHTML = "<p class=\"scene-hint\">Press + for quick actions</p><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
