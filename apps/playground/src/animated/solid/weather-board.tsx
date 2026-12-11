// Generated from the spec demo: edit registry spec, then run `pnpm generate`.
import { WeatherBoard } from '@registry/solid/weather-board'
import { useLog } from '../../components/solid/log'
import { weatherCities } from '../items'

export function Example() {
  const log = useLog()
  return (
    <WeatherBoard heading={'Weather'} subheading={'Where the team is today.'} cities={weatherCities} onCityChange={(e) => log(`City: ${e.id}`)} />
  )
}
