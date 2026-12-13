// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component, signal } from '@angular/core'
import { WeatherCard } from '@registry/angular/weather-card'
import { forecast } from '../items'

@Component({
  selector: 'demo-weather-card',
  imports: [WeatherCard],
  template: `
    <div data-slot="stack">
      <us-weather-card [city]="'Lisbon'" [temp]="17" [sky]="sky()" [high]="19" [low]="12" [hours]="forecast"></us-weather-card>
      <div data-slot="controls"><button type="button" (click)="sky.set(({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky()])">Change the sky</button></div>
    </div>
  `,
})
export class Example {
  protected readonly forecast = forecast
  protected readonly sky = signal('rain')
}
