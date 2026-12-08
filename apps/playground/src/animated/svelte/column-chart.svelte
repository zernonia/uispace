<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ColumnChart from '@registry/svelte/column-chart.svelte'
  import { revenueSeries, revenueRows, shuffleRows } from '../items'

  let data = $state(revenueRows)
  let stacked = $state(false)
</script>

<div data-slot="stack">
  <ColumnChart series={revenueSeries} data={data} stacked={stacked} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button><button type="button" onclick={() => (stacked = !stacked)}>Stack or group</button></div>
</div>
