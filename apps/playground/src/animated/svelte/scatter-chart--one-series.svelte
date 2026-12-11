<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ScatterChart from '@registry/svelte/scatter-chart.svelte'
  import { dealSeries, dealPoints, jiggle } from '../items'

  let points = $state(dealPoints)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Deals closed vs lost</small><b>$2.4M</b></span><em class="scene-delta">↑ 9.2%</em><span class="scene-range">Pipeline, Q3</span></div>
  <div data-slot="stack">
    <ScatterChart series={dealSeries.slice(0, 1)} points={points} xLabel={'Days to close'} yLabel={'Deal size ($k)'} />
    <div data-slot="controls"><button type="button" onclick={() => (points = jiggle(points))}>New data</button></div>
  </div>
</div>
