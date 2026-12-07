import { defineNumberTicker, type NumberTickerElement } from '@registry/web/number-ticker'
import { money, nextValue } from '../items'

export function mount(root: HTMLElement) {
  defineNumberTicker()
  root.innerHTML = `<div data-slot="stack" class="ticker-demo"><uv-number-ticker></uv-number-ticker><div data-slot="controls"><button type="button">Shuffle</button></div></div>`
  const ticker = root.querySelector('uv-number-ticker') as NumberTickerElement
  ticker.format = money
  ticker.value = 1234.5
  root.querySelector('button')!.addEventListener('click', () => (ticker.value = nextValue(ticker.value)))
}
