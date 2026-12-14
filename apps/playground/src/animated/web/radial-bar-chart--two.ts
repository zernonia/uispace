// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRadialBarChart, type RadialBarChartElement } from '@registry/web/radial-bar-chart'
import { goals, shuffleGoals } from '../items'

export function mount(root: HTMLElement) {
  defineRadialBarChart()
  let data = goals.slice(0, 2)
  const el = document.createElement('us-radial-bar-chart') as RadialBarChartElement
  const apply = () => {
    el.data = data
    el.label = 'On track'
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
    data = shuffleGoals(data)
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-narrow"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Quarterly goals</small><b>3 of 4</b></span><span class=\"scene-range\">On track</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
