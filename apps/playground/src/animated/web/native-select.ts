// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineNativeSelect, type NativeSelectElement } from '@registry/web/native-select'
import { log } from '../../components/web/log'
import { selectOptions } from '../items'

export function mount(root: HTMLElement) {
  defineNativeSelect()

  const el = document.createElement('us-native-select') as NativeSelectElement
  const apply = () => {
    el.options = selectOptions
    el.placeholder = 'Framework'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `Picked ${e.value}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<small class=\"scene-eyebrow\">New project</small><b>Which framework do you use?</b><i data-demo-here></i><p class=\"scene-hint\">We copy the components in that framework’s idiom.</p>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
