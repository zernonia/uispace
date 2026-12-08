// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { DonutChart } from '@registry/angular/donut-chart'
import { traffic } from '../items'

@Component({
  selector: 'demo-donut-chart',
  imports: [DonutChart],
  template: `
    <uv-donut-chart [data]="traffic" [label]="'Visits'"></uv-donut-chart>
  `,
})
export class Example {
  protected readonly traffic = traffic
}
