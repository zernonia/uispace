// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { Component } from '@angular/core'
import { WeatherBoard } from '@registry/angular/weather-board'
import { useLog } from '../../components/angular/log'
import { weatherCities } from '../items'

@Component({
  selector: 'demo-weather-board',
  imports: [WeatherBoard],
  template: `
    <us-weather-board [heading]="'Weather'" [subheading]="'Where the team is today.'" [cities]="weatherCities" (cityChange)="onCityChange($event)"></us-weather-board>
  `,
})
export class Example {
  protected readonly weatherCities = weatherCities
  protected readonly log = useLog()
  protected onCityChange(e: any) {
    this.log(`City: ${e.id}`)
  }
}
