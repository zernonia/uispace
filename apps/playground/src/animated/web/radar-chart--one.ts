// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineRadarChart, type RadarChartElement } from '@registry/web/radar-chart'
import { skillSeries, skillRows, shuffleRows } from '../items'

export function mount(root: HTMLElement) {
  defineRadarChart()
  let data = skillRows
  const el = document.createElement('us-radar-chart') as RadarChartElement
  const apply = () => {
    el.series = skillSeries.slice(0, 1)
    el.data = data
    el.max = 100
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
    data = shuffleRows(data)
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Team skills</small><b>82 / 100</b></span><em class=\"scene-delta\">↑ 5</em><span class=\"scene-range\">vs industry</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
