// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { ChoroplethReport } from '@registry/angular/choropleth-report'
import { useLog } from '../../components/angular/log'
import { worldAtlas, countryMetrics } from '../items'

@Component({
  selector: 'demo-choropleth-report',
  imports: [ChoroplethReport],
  template: `
    <uv-choropleth-report [heading]="'Where the sales come from'" [subheading]="'Switch the metric: the map and the ranking follow.'" [geo]="worldAtlas" [metrics]="countryMetrics" (metricChange)="onMetricChange($event)"></uv-choropleth-report>
  `,
})
export class Example {
  protected readonly worldAtlas = worldAtlas
  protected readonly countryMetrics = countryMetrics
  protected readonly log = useLog()
  protected onMetricChange(e: any) {
    this.log(`Metric: ${e.id}`)
  }
}
