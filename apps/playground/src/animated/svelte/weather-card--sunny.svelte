<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WeatherCard from '@registry/svelte/weather-card.svelte'
  import { forecast, forecastSun } from '../items'

  let sky = $state('sun')
</script>

<div data-slot="stack">
  <WeatherCard city={'Kuala Lumpur'} temp={31} sky={sky} high={33} low={25} hours={forecastSun} />
  <div data-slot="controls"><button type="button" onclick={() => (sky = ({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky])}>Change the sky</button></div>
</div>
