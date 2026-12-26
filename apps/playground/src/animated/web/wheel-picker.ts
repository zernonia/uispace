// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWheelPicker, type WheelPickerElement } from '@registry/web/wheel-picker'
import { log } from '../../components/web/log'
import { wakeColumns } from '../items'

export function mount(root: HTMLElement) {
  defineWheelPicker()
  let time = ['06', '45', 'AM']
  const el = document.createElement('us-wheel-picker') as WheelPickerElement
  const apply = () => {
    el.columns = wakeColumns
    el.value = time
    el.label = 'Wake-up time'
  }
  apply()

  el.addEventListener('valuechange', (event) => {
    const e = (event as CustomEvent).detail
    time = e.value
    apply()
    log(root, `Alarm at ${e.value[0]}:${e.value[1]} ${e.value[2]}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Sleep in"
  b0.addEventListener('click', () => {
    time = time[0] === '09' ? ['06', '45', 'AM'] : ['09', '30', 'AM']
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-wheel"
  scene.innerHTML = "<span class=\"scene-who\"><b>Wake up</b><small>Weekdays, before the kettle</small></span><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
