// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { createSignal } from 'solid-js'
import { WeatherCard } from '@registry/solid/weather-card'
import { forecast, forecastSun } from '../items'

export function Example() {
  const [sky, setSky] = createSignal('sun')
  return (
    <div data-slot="stack">
      <WeatherCard city={'Kuala Lumpur'} temp={31} sky={sky()} high={33} low={25} hours={forecastSun} />
      <div data-slot="controls"><button type="button" onClick={() => setSky(({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky()])}>Change the sky</button></div>
    </div>
  )
}
