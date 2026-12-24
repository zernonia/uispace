// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { definePieChart, type PieChartElement } from '@registry/web/pie-chart'
import { browsers, shuffle, traffic } from '../items'

export function mount(root: HTMLElement) {
  definePieChart()
  let data = traffic
  const el = document.createElement('us-pie-chart') as PieChartElement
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
  scene.className = "demo-scene scene-chart scene-chart-narrow"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Traffic sources</small><b>9,640</b></span><span class=\"scene-range\">Sessions, May</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
