<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WeatherBoard from '@registry/svelte/weather-board.svelte'
  import { useLog } from '../../components/svelte/log'
  import { weatherCities } from '../items'

  const log = useLog()

</script>

<WeatherBoard heading={'Weather'} subheading={'Where the team is today.'} cities={weatherCities} oncitychange={(e) => log(`City: ${e.id}`)} />
