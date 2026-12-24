// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineEditable, type EditableElement } from '@registry/web/editable'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineEditable()

  const el = document.createElement('us-editable') as EditableElement
  const apply = () => {
    el.value = ''
    el.placeholder = 'Name this board'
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
  scene.innerHTML = "<img class=\"scene-wide\" alt=\"\" src=\"https://images.unsplash.com/photo-1600759487717-62bbb608106e?auto=format&amp;fit=crop&amp;w=720&amp;h=300&amp;q=75\" /><small class=\"scene-eyebrow\">Album name</small><i data-demo-here></i><p class=\"scene-hint\">Click to rename · Enter saves · Esc cancels</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
