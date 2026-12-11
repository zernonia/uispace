<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import AreaChart from '@registry/svelte/area-chart.svelte'
  import { trafficSeries, trafficRows, shuffleRows, money } from '../items'

  let data = $state(trafficRows)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Visitors by channel</small><b>184,920</b></span><em class="scene-delta">↑ 12.4%</em><span class="scene-range">Jan – Sep</span></div>
  <div data-slot="stack">
    <AreaChart series={trafficSeries} data={data} stacked={true} format={money} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button></div>
  </div>
</div>
