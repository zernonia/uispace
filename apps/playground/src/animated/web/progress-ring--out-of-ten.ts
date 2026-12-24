// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineProgressRing, type ProgressRingElement } from '@registry/web/progress-ring'

export function mount(root: HTMLElement) {
  defineProgressRing()
  let value = 7
  const el = document.createElement('us-progress-ring') as ProgressRingElement
  const apply = () => {
    el.value = value
    el.max = 10
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-ring"
  scene.innerHTML = "<span class=\"scene-who\"><b>Reading goal</b><small>12 books this year</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
