// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { BarChart } from '@registry/angular/bar-chart'
import { monthly, shuffle, visitors } from '../items'

@Component({
  selector: 'demo-bar-chart--weekly',
  imports: [BarChart],
  template: `
    <div class="demo-scene scene-chart">
      <div class="scene-chart-head"><span><small>Daily visitors</small><b>13,870</b></span><span class="scene-range">This week</span></div>
      <div data-slot="stack">
        <us-bar-chart [data]="data()"></us-bar-chart>
        <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly monthly = monthly
  protected readonly shuffle = shuffle
  protected readonly visitors = visitors
  protected readonly data = signal(visitors)
}
