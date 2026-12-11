<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BoxPlotChart from '@registry/svelte/box-plot-chart.svelte'
  import { responseTimes, shuffleGroups, millis } from '../items'

  let data = $state(responseTimes)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Response time by endpoint</small><b>p50 214 ms</b></span><span class="scene-range">Last hour</span></div>
  <div data-slot="stack">
    <BoxPlotChart data={data} label={'Milliseconds, 40 requests each'} format={millis} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleGroups(data))}>New data</button></div>
  </div>
</div>
