// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { CoinFlip } from '@registry-pro/angular/coin-flip'

@Component({
  selector: 'demo-coin-flip--colors',
  imports: [CoinFlip],
  template: `
    <us-coin-flip [colors]="['#22d3ee', '#a78bfa', '#f472b6']"><strong class="pro-label">Heads or tails</strong></us-coin-flip>
  `,
})
export class Example {

}
