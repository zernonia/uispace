// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { defineWeatherCard, type WeatherCardElement } from '@registry/web/weather-card'
import { forecast, forecastSnow } from '../items'

export function mount(root: HTMLElement) {
  defineWeatherCard()
  let sky = 'snow'
  const el = document.createElement('us-weather-card') as WeatherCardElement
  const apply = () => {
    el.city = 'Reykjavík'
    el.temp = -2
    el.sky = sky
    el.high = 0
    el.low = -5
    el.hours = forecastSnow
    el.unit = 'f'
  }
  apply()


  const stack = document.createElement('div')
  stack.dataset.slot = 'stack'
  const row = document.createElement('div')
  row.dataset.slot = 'controls'
  const b0 = document.createElement('button')
  b0.type = 'button'
  b0.textContent = "Change the sky"
  b0.addEventListener('click', () => {
    sky = ({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky]
    apply()
  })
  row.append(b0)
  stack.append(el, row)
  root.append(stack)
}
