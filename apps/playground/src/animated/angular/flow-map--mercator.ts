// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { FlowMap } from '@registry/angular/flow-map'
import { worldAtlas, airports, flights, flightsLater, wholeNumber } from '../items'

@Component({
  selector: 'demo-flow-map--mercator',
  imports: [FlowMap],
  template: `
    <div class="demo-scene scene-map">
      <div class="scene-chart-head"><span><small>Weekly seats, thousands</small><b>Busiest routes</b></span><span class="scene-range">Point at a city</span></div>
      <div data-slot="stack">
        <us-flow-map [geo]="worldAtlas" [points]="airports" [flows]="flows()" [label]="'Seats a week (k)'" [format]="wholeNumber" [projection]="'mercator'"></us-flow-map>
        <div data-slot="controls"><button type="button" (click)="flows.set(flows()[0].value === flights[0].value ? flightsLater : flights)">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly worldAtlas = worldAtlas
  protected readonly airports = airports
  protected readonly flights = flights
  protected readonly flightsLater = flightsLater
  protected readonly wholeNumber = wholeNumber
  protected readonly flows = signal(flights)
}
