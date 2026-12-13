// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CoinFlip } from '@registry-pro/angular/coin-flip'

@Component({
  selector: 'demo-coin-flip',
  imports: [CoinFlip],
  template: `
    <us-coin-flip><strong class="pro-label">Heads or tails</strong></us-coin-flip>
  `,
})
export class Example {

}
