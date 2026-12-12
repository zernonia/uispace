// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { AnalyticsCard } from '@registry/angular/analytics-card'
import { worldLand, liveVisitors } from '../items'

@Component({
  selector: 'demo-analytics-card',
  imports: [AnalyticsCard],
  template: `
    <uv-analytics-card [label]="'Active users'" [value]="12480" [previous]="11206" [period]="'last week'" [geo]="worldLand" [points]="liveVisitors"></uv-analytics-card>
  `,
})
export class Example {
  protected readonly worldLand = worldLand
  protected readonly liveVisitors = liveVisitors
}
