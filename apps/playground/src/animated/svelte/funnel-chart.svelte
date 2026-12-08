<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FunnelChart from '@registry/svelte/funnel-chart.svelte'
  import { signupFunnel, shuffleFunnel } from '../items'

  let data = $state(signupFunnel)
</script>

<div data-slot="stack">
  <FunnelChart data={data} />
  <div data-slot="controls"><button type="button" onclick={() => (data = shuffleFunnel(data))}>New data</button></div>
</div>
