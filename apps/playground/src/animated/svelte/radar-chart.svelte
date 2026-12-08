<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import RadarChart from '@registry/svelte/radar-chart.svelte'
  import { skillSeries, skillRows, shuffleRows } from '../items'

  let data = $state(skillRows)
</script>

<div data-slot="stack">
  <RadarChart series={skillSeries} data={data} max={100} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button></div>
</div>
