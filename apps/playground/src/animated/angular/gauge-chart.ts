// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { GaugeChart } from '@registry/angular/gauge-chart'
import { gaugeZones, nextScore } from '../items'

@Component({
  selector: 'demo-gauge-chart',
  imports: [GaugeChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-gauge">
      <div class="scene-chart-head"><span><small>Hollow Oak Coffee</small><b>Account health</b></span><span class="scene-range">Updated 5m ago</span></div>
      <div data-slot="stack">
        <uv-gauge-chart [value]="value()" [label]="'Health score'" [zones]="gaugeZones"></uv-gauge-chart>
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
