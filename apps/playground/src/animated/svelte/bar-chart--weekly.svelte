<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import BarChart from '@registry/svelte/bar-chart.svelte'
  import { monthly, shuffle, visitors } from '../items'

  let data = $state(visitors)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>New subscriptions</small><b>1,906</b></span><em class="scene-delta">↑ 21%</em><span class="scene-range">Last 6 months</span></div>
  <div data-slot="stack">
    <BarChart data={data} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffle(data))}>New data</button></div>
  </div>
</div>
