// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWeatherBoard, type WeatherBoardElement } from '@registry/web/weather-board'
import { log } from '../../components/web/log'
import { weatherCities } from '../items'

export function mount(root: HTMLElement) {
  defineWeatherBoard()

  const el = document.createElement('us-weather-board') as WeatherBoardElement
  const apply = () => {
    el.heading = 'Weather'
    el.subheading = 'Where the team is today.'
    el.cities = weatherCities
  }
  apply()

  el.addEventListener('citychange', (event) => {
    const e = (event as CustomEvent).detail
    log(root, `City: ${e.id}`)
  })
  root.append(el)
}
