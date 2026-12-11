<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ComposedChart from '@registry/svelte/composed-chart.svelte'
  import { composedSeries, composedRows, shuffleRows, usdWhole } from '../items'

  let data = $state(composedRows)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Revenue, costs and profit</small><b>$212k</b></span><em class="scene-delta">↑ 14.2%</em><span class="scene-range">Jan – Aug</span></div>
  <div data-slot="stack">
    <ComposedChart series={composedSeries} data={data} format={usdWhole} curve={'linear'} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleRows(data))}>New data</button></div>
  </div>
</div>
