<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WaterfallChart from '@registry/svelte/waterfall-chart.svelte'
  import { profitBridge, shuffleSteps, usdWhole } from '../items'

  let data = $state(profitBridge)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>From revenue to profit</small><b>$92k</b></span><span class="scene-range">Q3, in thousands</span></div>
  <div data-slot="stack">
    <WaterfallChart data={data} format={usdWhole} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleSteps(data))}>New data</button></div>
  </div>
</div>
