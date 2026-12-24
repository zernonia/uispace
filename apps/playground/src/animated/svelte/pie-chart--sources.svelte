<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import PieChart from '@registry/svelte/pie-chart.svelte'
  import { browsers, shuffle, traffic } from '../items'

  let data = $state(traffic)
</script>

<div class="demo-scene scene-chart scene-chart-narrow">
  <div class="scene-chart-head"><span><small>Traffic sources</small><b>9,640</b></span><span class="scene-range">Sessions, May</span></div>
  <div data-slot="stack">
    <PieChart data={data} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffle(data))}>New data</button></div>
  </div>
</div>
