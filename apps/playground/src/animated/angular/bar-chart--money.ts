// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { BarChart } from '@registry/angular/bar-chart'
import { monthly, shuffle } from '../items'

@Component({
  selector: 'demo-bar-chart--money',
  imports: [BarChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>New subscriptions</small><b>1,906</b></span><em class="scene-delta">↑ 21%</em><span class="scene-range">Last 6 months</span></div>
      <div data-slot="stack">
        <us-bar-chart [data]="data()" [format]="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"></us-bar-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly monthly = monthly
  protected readonly shuffle = shuffle
  protected readonly data = signal(monthly)
}
