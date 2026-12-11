// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { BrushAreaChart } from '@registry/angular/brush-area-chart'
import { sunspotSeries, sunspots, sunspotRange, wholeNumber } from '../items'

@Component({
  selector: 'demo-brush-area-chart',
  imports: [BrushAreaChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-wide">
      <div class="scene-chart-head"><span><small>Solar cycle 25 forecast</small><b>Sunspot number</b></span><span class="scene-range">Drag the window below</span></div>
      <uv-brush-area-chart [series]="sunspotSeries" [data]="sunspots" [range]="sunspotRange" [format]="wholeNumber"></uv-brush-area-chart>
    </div>
  `,
})
export class Example {
  protected readonly sunspotSeries = sunspotSeries
  protected readonly sunspots = sunspots
  protected readonly sunspotRange = sunspotRange
  protected readonly wholeNumber = wholeNumber
}
