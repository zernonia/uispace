// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DonutChart } from '@registry/angular/donut-chart'
import { traffic, browsers } from '../items'

@Component({
  selector: 'demo-donut-chart--browsers',
  imports: [DonutChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Browsers</small><b>11,820</b></span><span class="scene-range">This week</span></div>
      <us-donut-chart [data]="browsers" [label]="'Visitors'"></us-donut-chart>
    </div>
  `,
})
export class Example {
  protected readonly traffic = traffic
  protected readonly browsers = browsers
}
