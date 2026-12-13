// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WaterfallChart } from '@registry/angular/waterfall-chart'
import { profitBridge, shuffleSteps, usdWhole, cashBridge } from '../items'

@Component({
  selector: 'demo-waterfall-chart--cash',
  imports: [WaterfallChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Cash flow</small><b>$133k</b></span><span class="scene-range">March, in thousands</span></div>
      <div data-slot="stack">
        <us-waterfall-chart [data]="data()" [format]="usdWhole"></us-waterfall-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffleSteps(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly profitBridge = profitBridge
  protected readonly shuffleSteps = shuffleSteps
  protected readonly usdWhole = usdWhole
  protected readonly cashBridge = cashBridge
  protected readonly data = signal(cashBridge)
}
