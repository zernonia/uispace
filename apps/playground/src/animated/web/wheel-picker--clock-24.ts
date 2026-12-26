// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWheelPicker, type WheelPickerElement } from '@registry/web/wheel-picker'
import { log } from '../../components/web/log'
import { wakeColumns, wakeColumns24 } from '../items'

export function mount(root: HTMLElement) {
  defineWheelPicker()
  let time = ['22', '48']
  const el = document.createElement('us-wheel-picker') as WheelPickerElement
  const apply = () => {
    el.columns = wakeColumns24
    el.value = time
    el.label = 'Departure'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    time = e.value
    apply()
    log(root, `Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-wheel"
  scene.innerHTML = "<span class=\"scene-who\"><b>Night train</b><small>Leave the platform at</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
