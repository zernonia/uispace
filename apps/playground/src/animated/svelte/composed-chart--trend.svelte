<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ComposedChart from '@registry/svelte/composed-chart.svelte'
  import { composedSeries, composedRows, shuffleRows, usdWhole, trendSeries, trendRows } from '../items'

  let data = $state(trendRows)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Sign-ups against target</small><b>2,846</b></span><span class="scene-range">This week</span></div>
  <div data-slot="stack">
    <ComposedChart series={trendSeries} data={data} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button></div>
  </div>
</div>
