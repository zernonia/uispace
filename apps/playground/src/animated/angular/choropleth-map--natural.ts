// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { ChoroplethMap } from '@registry/angular/choropleth-map'
import { worldAtlas, lifeExpectancy, lifeExpectancyLater, wholeNumber } from '../items'

@Component({
  selector: 'demo-choropleth-map--natural',
  imports: [ChoroplethMap],
  template: `
    <div class="demo-scene scene-map">
      <div class="scene-chart-head"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span class="scene-range">Three bands</span></div>
      <div data-slot="stack">
        <us-choropleth-map [geo]="worldAtlas" [data]="data()" [label]="'Years'" [format]="wholeNumber" [projection]="'natural-earth'" [steps]="3"></us-choropleth-map>
        <div data-slot="controls"><button type="button" (click)="data.set(data()[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy)">New data</button></div>
      </div>
    </div>
  `,
})
export class Example {
  protected readonly worldAtlas = worldAtlas
  protected readonly lifeExpectancy = lifeExpectancy
  protected readonly lifeExpectancyLater = lifeExpectancyLater
  protected readonly wholeNumber = wholeNumber
  protected readonly data = signal(lifeExpectancy)
}
