// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { GaugeChart } from '@registry/angular/gauge-chart'
import { gaugeZones, nextScore } from '../items'

@Component({
  selector: 'demo-gauge-chart--plain',
  imports: [GaugeChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-gauge">
      <div class="scene-chart-head"><span><small>web-1</small><b>Load</b></span><span class="scene-range">Updated just now</span></div>
      <div data-slot="stack">
        <us-gauge-chart [value]="value()" [label]="'CPU'"></us-gauge-chart>
        <div data-slot="controls"><button type="button" (click)="value.set(nextScore(value()))">New value</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly gaugeZones = gaugeZones
  protected readonly nextScore = nextScore
  protected readonly value = signal(72)
}
