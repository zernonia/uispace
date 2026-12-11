<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SunburstChart from '@registry/svelte/sunburst-chart.svelte'
  import { spendTree, shuffleTree, usdCompact } from '../items'

  let data = $state(spendTree)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Spend by team</small><b>$1.94M</b></span><span class="scene-range">Click a ring to open it</span></div>
  <div data-slot="stack">
    <SunburstChart data={data} label={'All spend'} format={usdCompact} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleTree(data))}>New data</button></div>
  </div>
</div>
