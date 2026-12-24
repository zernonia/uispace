// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBarChart, type BarChartElement } from '@registry/web/bar-chart'
import { monthly, shuffle, visitors } from '../items'

export function mount(root: HTMLElement) {
  defineBarChart()
  let data = visitors
  const el = document.createElement('us-bar-chart') as BarChartElement
  const apply = () => {
    el.data = data
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "New data"
  b0.addEventListener('click', () => {
    data = shuffle(data)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Daily visitors</small><b>13,870</b></span><span class=\"scene-range\">This week</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
