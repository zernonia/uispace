<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AreaChart from '@registry/svelte/area-chart.svelte'
  import { trafficSeries, trafficRows, shuffleRows } from '../items'

  let data = $state(trafficRows)
</script>

<div data-slot="stack">
  <AreaChart series={trafficSeries} data={data} stacked={true} curve={'linear'} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button></div>
</div>
