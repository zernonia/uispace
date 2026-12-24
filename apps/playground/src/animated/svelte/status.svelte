<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Status from '@registry/svelte/status.svelte'
  import { cycle, statuses } from '../items'

  let status = $state('online')
</script>

<div class="demo-scene scene-people">
  <span class="scene-icon scene-icon-api">⚡</span><span class="scene-who"><b>API gateway</b><small>eu-west · 99.98% this month</small></span>
  <div data-slot="stack">
    <Status status={status} />
    <div data-slot="controls"><button type="button" onclick={() => (status = cycle(statuses, status))}>Next state</button></div>
  </div>
  <span class="scene-icon scene-icon-hook">🪝</span><span class="scene-who"><b>Webhooks</b><small>us-east · 100% this month</small></span><span class="scene-pill">Online</span>
</div>
