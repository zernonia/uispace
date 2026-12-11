<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PyramidChart from '@registry/svelte/pyramid-chart.svelte'
  import { populationRows, shufflePairs } from '../items'

  let data = $state(populationRows)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Population by age</small><b>8.9k</b></span><span class="scene-range">Census 2026</span></div>
  <div data-slot="stack">
    <PyramidChart data={data} left={'Men'} right={'Women'} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shufflePairs(data))}>New data</button></div>
  </div>
</div>
