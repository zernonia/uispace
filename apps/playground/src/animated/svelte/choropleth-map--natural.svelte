<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ChoroplethMap from '@registry/svelte/choropleth-map.svelte'
  import { worldAtlas, lifeExpectancy, lifeExpectancyLater, wholeNumber } from '../items'

  let data = $state(lifeExpectancy)
</script>

<div class="demo-scene scene-map">
  <div class="scene-chart-head"><span><small>Life expectancy at birth</small><b>73.4 years</b></span><span class="scene-range">Three bands</span></div>
  <div data-slot="stack">
    <ChoroplethMap geo={worldAtlas} data={data} label={'Years'} format={wholeNumber} projection={'natural-earth'} steps={3} />
    <div data-slot="controls"><button type="button" onclick={() => (data = data[0].value === lifeExpectancy[0].value ? lifeExpectancyLater : lifeExpectancy)}>New data</button></div>
  </div>
</div>
