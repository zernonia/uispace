// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CoinFlip } from '@registry-pro/angular/coin-flip'

@Component({
  selector: 'demo-coin-flip--slow',
  imports: [CoinFlip],
  template: `
    <uv-coin-flip [speed]="0.3"><strong class="pro-label">Heads or tails</strong></uv-coin-flip>
  `,
})
export class Example {

}
