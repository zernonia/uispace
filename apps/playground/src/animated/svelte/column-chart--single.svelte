<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ColumnChart from '@registry/svelte/column-chart.svelte'
  import { revenueSeries, revenueRows, shuffleRows } from '../items'

  let data = $state(revenueRows)
  let stacked = $state(false)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Revenue by stream</small><b>$412,600</b></span><em class="scene-delta">↑ 8.1%</em><span class="scene-range">By quarter</span></div>
  <div data-slot="stack">
    <ColumnChart series={revenueSeries.slice(0, 1)} data={data} stacked={stacked} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button><button type="button" onclick={() => (stacked = !stacked)}>Stack or group</button></div>
  </div>
</div>
