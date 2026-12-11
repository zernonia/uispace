<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ColumnChart from '@registry/svelte/column-chart.svelte'
  import { revenueSeries, revenueRows, shuffleRows, trafficSeries, trafficRows } from '../items'

  let data = $state(trafficRows)
  let stacked = $state(false)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><span class="scene-range">Jan – Dec</span></div>
  <div data-slot="stack">
    <ColumnChart series={trafficSeries} data={data} stacked={stacked} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button><button type="button" onclick={() => (stacked = !stacked)}>Stack or group</button></div>
  </div>
</div>
