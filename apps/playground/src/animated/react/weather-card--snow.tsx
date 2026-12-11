/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { WeatherCard } from '@registry/react/weather-card'
import { forecast, forecastSnow } from '../items'

export function Example() {
  const [sky, setSky] = useState('snow')
  return (
    <div data-slot="stack">
      <WeatherCard city={'Reykjavík'} temp={-2} sky={sky} high={0} low={-5} hours={forecastSnow} unit={'f'} />
      <div data-slot="controls"><button type="button" onClick={() => setSky(({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky])}>Change the sky</button></div>
    </div>
  )
}
