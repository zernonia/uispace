// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRatioSlider, type RatioSliderElement } from '@registry/web/ratio-slider'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineRatioSlider()

  const el = document.createElement('us-ratio-slider') as RatioSliderElement
  const apply = () => {
    el.value = 30
    el.leftLabel = 'Espresso'
    el.rightLabel = 'Milk'
    el.step = 5
    el.sound = true
  }
  apply()

  el.addEventListener('change', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.left}% / ${e.right}%`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-coffee"
  scene.innerHTML = "<span class=\"scene-who\"><b>☕ Your blend</b><small>Slide between a rich and a light roast</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
