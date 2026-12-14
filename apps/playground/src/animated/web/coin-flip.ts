// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineCoinFlip, type CoinFlipElement } from '@registry-pro/web/coin-flip'

export function mount(root: HTMLElement) {
  defineCoinFlip()

  const el = document.createElement('us-coin-flip') as CoinFlipElement
  el.innerHTML = "<strong class=\"pro-label\">Heads or tails</strong>"
  const apply = () => {
    // no props
  }
  apply()


  root.append(el)
}
