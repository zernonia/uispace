// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCandlestickChart, type CandlestickChartElement } from '@registry/web/candlestick-chart'
import { candles, usd, shuffleCandles } from '../items'

export function mount(root: HTMLElement) {
  defineCandlestickChart()
  let data = candles
  const el = document.createElement('us-candlestick-chart') as CandlestickChartElement
  const apply = () => {
    el.data = data
    el.format = usd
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
    data = shuffleCandles()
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
  scene.innerHTML = "<div class=\"scene-chart-head\"><span><small>UVRS</small><b>$151.84</b></span><em class=\"scene-delta\">↑ 6.9%</em><span class=\"scene-range\">Daily, Nov</span></div><i data-demo-here></i>"
  scene.querySelector('[data-demo-here]')!.replaceWith(node)
  root.append(scene)
}
