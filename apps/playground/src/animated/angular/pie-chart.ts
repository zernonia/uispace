// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { PieChart } from '@registry/angular/pie-chart'
import { browsers, shuffle } from '../items'

@Component({
  selector: 'demo-pie-chart',
  imports: [PieChart],
  template: `
    <div data-slot="stack">
      <uv-pie-chart [data]="data()"></uv-pie-chart>
      <div data-slot="controls"><button type="button" (click)="data.set(shuffle(data()))">New data</button></div>
    </div>
  `,
})
export class Example {
  protected readonly browsers = browsers
  protected readonly shuffle = shuffle
  protected readonly data = signal(browsers)
}
