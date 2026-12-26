<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import SplitFlap from '@registry/svelte/split-flap.svelte'
  import { boards } from '../items'

  let at = $state(0)
</script>

<div data-slot="stack">
  <SplitFlap lines={boards[at]} label={'Departures'} />
  <div data-slot="controls"><button type="button" onclick={() => (at = at === 0 ? 1 : 0)}>Next departures</button></div>
</div>
