// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMaskedInput, type MaskedInputElement } from '@registry/web/masked-input'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineMaskedInput()
  let typed = ''
  const el = document.createElement('us-masked-input') as MaskedInputElement
  const apply = () => {
    el.value = typed
    el.preset = 'date'
    el.label = 'Date of birth'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    typed = e.value
    apply()
    log(root, `${e.value}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<b>Date of birth</b><i data-demo-here></i><span class=\"scene-hint\">Day first.</span>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
