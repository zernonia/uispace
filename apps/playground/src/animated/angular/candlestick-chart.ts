// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { CandlestickChart } from '@registry/angular/candlestick-chart'
import { candles, usd, shuffleCandles } from '../items'

@Component({
  selector: 'demo-candlestick-chart',
  imports: [CandlestickChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>UVRS</small><b>$151.84</b></span><em class="scene-delta">↑ 6.9%</em><span class="scene-range">Daily, Nov</span></div>
      <div data-slot="stack">
        <uv-candlestick-chart [data]="data()" [format]="usd"></uv-candlestick-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleCandles())">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly candles = candles
  protected readonly usd = usd
  protected readonly shuffleCandles = shuffleCandles
  protected readonly data = signal(candles)
}
