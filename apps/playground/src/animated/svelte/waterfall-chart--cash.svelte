<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import WaterfallChart from '@registry/svelte/waterfall-chart.svelte'
  import { profitBridge, shuffleSteps, usdWhole, cashBridge } from '../items'

  let data = $state(cashBridge)
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Cash flow</small><b>$133k</b></span><span class="scene-range">March, in thousands</span></div>
  <div data-slot="stack">
    <WaterfallChart data={data} format={usdWhole} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleSteps(data))}>New data</button></div>
  </div>
</div>
