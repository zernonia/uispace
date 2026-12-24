// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineAngleSlider, type AngleSliderElement } from '@registry/web/angle-slider'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineAngleSlider()

  const el = document.createElement('us-angle-slider') as AngleSliderElement
  const apply = () => {
    el.value = 200
    el.step = 5
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.value}°`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-ring"
  scene.innerHTML = "<span class=\"scene-who\"><b>Wind direction</b><small>Blowing from the north-east</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
