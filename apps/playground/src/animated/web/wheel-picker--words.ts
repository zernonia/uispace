// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWheelPicker, type WheelPickerElement } from '@registry/web/wheel-picker'
import { log } from '../../components/web/log'
import { wakeColumns, tripColumns } from '../items'

export function mount(root: HTMLElement) {
  defineWheelPicker()
  let time = ['saturday', 'dinner']
  const el = document.createElement('us-wheel-picker') as WheelPickerElement
  const apply = () => {
    el.columns = tripColumns
    el.value = time
    el.label = 'Booking'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    time = e.value
    apply()
    log(root, `${e.value[0]}, ${e.value[1]}`)
  })
  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-wheel"
  scene.innerHTML = "<span class=\"scene-who\"><b>Book a table</b><small>We hold it for fifteen minutes</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
