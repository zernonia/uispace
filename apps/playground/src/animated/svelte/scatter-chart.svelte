<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import ScatterChart from '@registry/svelte/scatter-chart.svelte'
  import { dealSeries, dealPoints, jiggle } from '../items'

  let points = $state(dealPoints)
</script>

<div data-slot="stack">
  <ScatterChart series={dealSeries} points={points} xLabel={'Days to close'} yLabel={'Deal size ($k)'} />
  <div data-slot="controls"><button type="button" onclick={() => (points = jiggle(points))}>New data</button></div>
</div>
