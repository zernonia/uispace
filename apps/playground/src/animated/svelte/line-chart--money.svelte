<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import LineChart from '@registry/svelte/line-chart.svelte'
  import { visitors, shuffle, money, monthly } from '../items'

  let data = $state(monthly)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Monthly revenue</small><b>$1,692</b></span><span class="scene-range">Jan – Jul</span></div>
  <div data-slot="stack">
    <LineChart data={data} format={money} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffle(data))}>New data</button></div>
  </div>
</div>
