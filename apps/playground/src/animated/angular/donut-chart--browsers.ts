// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DonutChart } from '@registry/angular/donut-chart'
import { traffic, browsers } from '../items'

@Component({
  selector: 'demo-donut-chart--browsers',
  imports: [DonutChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><em class="scene-delta">↑ 3.2%</em><span class="scene-range">This week</span></div>
      <uv-donut-chart [data]="browsers" [label]="'Visitors'"></uv-donut-chart>
    </div>
  `,
})
export class Example {
  protected readonly traffic = traffic
  protected readonly browsers = browsers
}
