<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Status from '@registry/svelte/status.svelte'
  import { cycle, statuses } from '../items'

  let status = $state('online')
</script>

<div data-slot="stack">
  <Status status={status} />
  <div data-slot="controls"><button type="button" onclick={() => (status = cycle(statuses, status))}>Next state</button></div>
</div>
