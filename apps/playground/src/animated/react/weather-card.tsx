/** @jsxImportSource react */
// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { useState } from 'react'
import { WeatherCard } from '@registry/react/weather-card'
import { forecast } from '../items'

export function Example() {
  const [sky, setSky] = useState('rain')
  return (
    <div data-slot="stack">
      <WeatherCard city={'Lisbon'} temp={17} sky={sky} high={19} low={12} hours={forecast} />
      <div data-slot="controls"><button type="button" onClick={() => setSky(({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky])}>Change the sky</button></div>
    </div>
  )
}
