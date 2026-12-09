<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WeatherCard from '@registry/svelte/weather-card.svelte'
  import { forecast } from '../items'

  let sky = $state('rain')
</script>

<div data-slot="stack">
  <WeatherCard city={'Lisbon'} temp={17} sky={sky} high={19} low={12} hours={forecast} />
  <div data-slot="controls"><button type="button" onclick={() => (sky = ({ rain: 'sun', sun: 'snow', snow: 'storm', storm: 'cloud', cloud: 'rain' })[sky])}>Change the sky</button></div>
</div>
