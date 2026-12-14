// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRangeAreaChart, type RangeAreaChartElement } from '@registry/web/range-area-chart'
import { temperatures, celsius, shuffleRanges, bandOnly } from '../items'

export function mount(root: HTMLElement) {
  defineRangeAreaChart()
  let data = bandOnly
  const el = document.createElement('us-range-area-chart') as RangeAreaChartElement
  const apply = () => {
    el.data = data
    el.label = 'Average'
    el.format = celsius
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
    data = shuffleRanges(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Lisbon, daily range</small><b>8° – 28°</b></span><span class=\"scene-range\">Lows and highs</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
