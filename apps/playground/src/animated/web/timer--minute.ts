// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineTimer, type TimerElement } from '@registry/web/timer'
import { log } from '../../components/web/log'

export function mount(root: HTMLElement) {
  defineTimer()

  const el = document.createElement('us-timer') as TimerElement
  const apply = () => {
    el.duration = 60
  }
  apply()

  el.addEventListener('complete', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.duration}s are up`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-ring"
  scene.innerHTML = "<span class=\"scene-who\"><b>🧘 Breathe</b><small>In for four, out for six</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
