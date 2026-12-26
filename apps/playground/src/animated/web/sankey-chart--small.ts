// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineSankeyChart, type SankeyChartElement } from '@registry/web/sankey-chart'
import { log } from '../../components/web/log'
import { ticketStops, ticketFlows, ticketWinter, euro, shopStops, shopFlows } from '../items'

export function mount(root: HTMLElement) {
  defineSankeyChart()
  let flows = ticketFlows
  let season = 'summer'
  const el = document.createElement('us-sankey-chart') as SankeyChartElement
  const apply = () => {
    el.stops = shopStops
    el.flows = shopFlows
    el.label = 'March'
    el.format = euro
  }
  apply()

  el.addEventListener('pick', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `${e.stop.label}`)
  })
  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Summer"
  b0.addEventListener('click', () => {
    flows = ticketFlows
    apply()
  })
  row.append(b0)
  const b1 = document.createElement('button')
  b1.type = 'button'
  b1.textContent = "Winter"
  b1.addEventListener('click', () => {
    flows = ticketWinter
    apply()
  })
  row.append(b1)
  stack.append(el, row)
  place(root, stack)
}

// The demo's scene: static markup around the component.
function place(root: HTMLElement, node: HTMLElement) {
  const scene = document.createElement('div')
  scene.className = "demo-scene scene-chart scene-chart-wide"
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>Where a ferry ticket goes</small><b>€24.00</b></span><span class=\"scene-range\">Point at a stop</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
