<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FunnelChart from '@registry/svelte/funnel-chart.svelte'
  import { signupFunnel, shuffleFunnel } from '../items'

  let data = $state(signupFunnel.slice(0, 3))
</script>

<div class="demo-scene scene-chart">
  <div class="scene-chart-head"><span><small>Sign-up funnel</small><b>3.0%</b></span><em class="scene-delta">↑ 0.4 pts</em><span class="scene-range">Visit to paid</span></div>
  <div data-slot="stack">
    <FunnelChart data={data} />
    <div data-slot="controls"><button type="button" onclick={() => (data = shuffleFunnel(data))}>New data</button></div>
  </div>
</div>
