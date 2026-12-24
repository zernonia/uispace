// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { LineChart } from '@registry/angular/line-chart'
import { visitors, shuffle, money, monthly } from '../items'

@Component({
  selector: 'demo-line-chart--money',
  imports: [LineChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Monthly revenue</small><b>$1,692</b></span><span class="scene-range">Jan – Jul</span></div>
      <div data-slot="stack">
        <us-line-chart [data]="data()" [format]="money"></us-line-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly visitors = visitors
  protected readonly shuffle = shuffle
  protected readonly money = money
  protected readonly monthly = monthly
  protected readonly data = signal(monthly)
}
