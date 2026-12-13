// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { HeatmapChart } from '@registry/angular/heatmap-chart'
import { activity } from '../items'

@Component({
  selector: 'demo-heatmap-chart--levels',
  imports: [HeatmapChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-wide">
      <div class="scene-chart-head"><span><small>Contributions</small><b>845</b></span><em class="scene-delta">↑ 31%</em><span class="scene-range">Last 6 months</span></div>
      <us-heatmap-chart [data]="activity" [unit]="'commits'" [levels]="3"></us-heatmap-chart>
    </div>
  `,
})
export class Example {
  protected readonly activity = activity
}
