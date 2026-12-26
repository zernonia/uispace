// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineMaskedInput, type MaskedInputElement } from '@registry/web/masked-input'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineMaskedInput()
  let typed = '1250'
  const el = document.createElement('us-masked-input') as MaskedInputElement
  const apply = () => {
    el.value = typed
    el.preset = 'money'
    el.label = 'Monthly budget'
    el.currency = 'EUR'
    el.locale = 'de-DE'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    typed = e.value
    apply()
    log(root, `${e.raw || "Empty"}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-field"
  scene.innerHTML = "<b>Monthly budget</b><i data-demo-here></i><span class=\"scene-hint\">Euros, written the German way.</span>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
