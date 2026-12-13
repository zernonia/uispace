// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WeatherCard } from '@registry/angular/weather-card'
import { forecast, forecastSnow } from '../items'

@Component({
  selector: 'demo-weather-card--snow',
  imports: [WeatherCard],
  template: `
    <div data-slot="stack">
      <us-weather-card [city]="'Reykjavík'" [temp]="-2" [sky]="sky()" [high]="0" [low]="-5" [hours]="forecastSnow" [unit]="'f'"></us-weather-card>
      <div data-slot="controls"><button type="button" (click)="sky.set(({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky()])">Change the sky</button></div>
    </div>
  `,
})
export class Example {
  protected readonly forecast = forecast
  protected readonly forecastSnow = forecastSnow
  protected readonly sky = signal('snow')
}
