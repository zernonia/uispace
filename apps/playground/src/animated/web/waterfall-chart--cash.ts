// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWaterfallChart, type WaterfallChartElement } from '@registry/web/waterfall-chart'
import { profitBridge, shuffleSteps, usdWhole, cashBridge } from '../items'

export function mount(root: HTMLElement) {
  defineWaterfallChart()
  let data = cashBridge
  const el = document.createElement('us-waterfall-chart') as WaterfallChartElement
  const apply = () => {
    el.data = data
    el.format = usdWhole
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
    data = shuffleSteps(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Cash flow</small><b>$133k</b></span><span class=\"scene-range\">March, in thousands</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
