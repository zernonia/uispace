// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { GaugeChart } from '@registry/angular/gauge-chart'
import { gaugeZones, nextScore, latencyZones } from '../items'

@Component({
  selector: 'demo-gauge-chart--latency',
  imports: [GaugeChart],
  template: `
    <div class="demo-scene scene-chart scene-chart-gauge">
      <div class="scene-chart-head"><span><small>API gateway</small><b>Latency</b></span><span class="scene-range">Updated 1m ago</span></div>
      <div data-slot="stack">
        <uv-gauge-chart [value]="value()" [label]="'Latency, ms'" [zones]="latencyZones" [max]="400"></uv-gauge-chart>
        <div data-slot="controls"><button type="button" (click)="value.set(nextScore(value()))">New value</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly gaugeZones = gaugeZones
  protected readonly nextScore = nextScore
  protected readonly latencyZones = latencyZones
  protected readonly value = signal(182)
}
