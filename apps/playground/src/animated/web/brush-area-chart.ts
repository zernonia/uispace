// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineBrushAreaChart, type BrushAreaChartElement } from '@registry/web/brush-area-chart'
import { sunspotSeries, sunspots, sunspotRange, wholeNumber } from '../items'

export function mount(root: HTMLElement) {
  defineBrushAreaChart()

  const el = document.createElement('us-brush-area-chart') as BrushAreaChartElement
  const apply = () => {
    el.series = sunspotSeries
    el.data = sunspots
    el.range = sunspotRange
    el.format = wholeNumber
  }
  apply()


  place(root, el)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-wide"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Solar cycle 25 forecast</small><b>Sunspot number</b></span><span class=\"scene-range\">Drag the window below</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
