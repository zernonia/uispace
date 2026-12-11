// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEditable, type EditableElement } from '@registry/web/editable'
import { log } from '../../components/web/log'
import { editableLong } from '../items'

export function mount(root: HTMLElement) {
  defineEditable()

  const el = document.createElement('uv-editable') as EditableElement
  const apply = () => {
    el.value = editableLong
  }
  apply()
  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Renamed to “${e.value}”`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<small class=\"scene-eyebrow\">Project name</small><i data-demo-here></i><p class=\"scene-hint\">Click to rename · Enter saves · Esc cancels</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
