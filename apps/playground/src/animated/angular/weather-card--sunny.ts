// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WeatherCard } from '@registry/angular/weather-card'
import { forecast, forecastSun } from '../items'

@Component({
  selector: 'demo-weather-card--sunny',
  imports: [WeatherCard],
  template: `
    <div data-slot="stack">
      <uv-weather-card [city]="'Kuala Lumpur'" [temp]="31" [sky]="sky()" [high]="33" [low]="25" [hours]="forecastSun"></uv-weather-card>
      <div data-slot="controls"><button type="button" (click)="sky.set(({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky()])">Change the sky</button></div>
    </div>
  `,
})
export class Example {
  protected readonly forecast = forecast
  protected readonly forecastSun = forecastSun
  protected readonly sky = signal('sun')
}
