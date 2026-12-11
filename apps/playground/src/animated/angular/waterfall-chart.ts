// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WaterfallChart } from '@registry/angular/waterfall-chart'
import { profitBridge, shuffleSteps, usdWhole } from '../items'

@Component({
  selector: 'demo-waterfall-chart',
  imports: [WaterfallChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>From revenue to profit</small><b>$92k</b></span><span class="scene-range">Q3, in thousands</span></div>
      <div data-slot="stack">
        <uv-waterfall-chart [data]="data()" [format]="usdWhole"></uv-waterfall-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleSteps(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly profitBridge = profitBridge
  protected readonly shuffleSteps = shuffleSteps
  protected readonly usdWhole = usdWhole
  protected readonly data = signal(profitBridge)
}
