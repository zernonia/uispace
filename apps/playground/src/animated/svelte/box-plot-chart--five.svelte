<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BoxPlotChart from '@registry/svelte/box-plot-chart.svelte'
  import { responseTimes, shuffleGroups, millis, scoreBoxes } from '../items'

  let data = $state(scoreBoxes)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Review scores</small><b>Median 69</b></span><span class="scene-range">Spring cohort</span></div>
  <div data-slot="stack">
    <BoxPlotChart data={data} label={'Review scores out of 100'} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleGroups(data))}>New data</button></div>
  </div>
</div>
