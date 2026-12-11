<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WeatherCard from '@registry/svelte/weather-card.svelte'
  import { forecast, forecastSnow } from '../items'

  let sky = $state('snow')
</script>

<div data-slot="stack">
  <WeatherCard city={'Reykjavík'} temp={-2} sky={sky} high={0} low={-5} hours={forecastSnow} unit={'f'} />
  <div data-slot="controls"><button type="button" onclick={() => (sky = ({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky])}>Change the sky</button></div>
</div>
