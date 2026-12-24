// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PieChart } from '@registry/angular/pie-chart'
import { browsers, shuffle, traffic } from '../items'

@Component({
  selector: 'demo-pie-chart--sources',
  imports: [PieChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-narrow">
      <div class="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><span class="scene-range">Sessions, May</span></div>
      <div data-slot="stack">
        <us-pie-chart [data]="data()"></us-pie-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly browsers = browsers
  protected readonly shuffle = shuffle
  protected readonly traffic = traffic
  protected readonly data = signal(traffic)
}
