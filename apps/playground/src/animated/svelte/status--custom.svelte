<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Status from '@registry/svelte/status.svelte'
  import { cycle, statuses } from '../items'

  let status = $state('degraded')
</script>

<Status status={status} label={'Slow API responses'} />
