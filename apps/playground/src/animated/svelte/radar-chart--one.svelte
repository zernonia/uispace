<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RadarChart from '@registry/svelte/radar-chart.svelte'
  import { skillSeries, skillRows, shuffleRows } from '../items'

  let data = $state(skillRows)
</script>

<div class="demo-scene scene-chart scene-chart-narrow">
  <div class="scene-chart-head"><span><small>Team skills</small><b>82 / 100</b></span><em class="scene-delta">↑ 5</em><span class="scene-range">vs industry</span></div>
  <div data-slot="stack">
    <RadarChart series={skillSeries.slice(0, 1)} data={data} max={100} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button></div>
  </div>
</div>
