// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeatmapChart } from '@registry/angular/heatmap-chart'
import { activity } from '../items'

@Component({
  selector: 'demo-heatmap-chart',
  imports: [HeatmapChart],
  template: `
    <uv-heatmap-chart [data]="activity" [unit]="'commits'"></uv-heatmap-chart>
  `,
})
export class Example {
  protected readonly activity = activity
}
