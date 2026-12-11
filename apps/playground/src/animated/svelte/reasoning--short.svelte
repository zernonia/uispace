<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Reasoning from '@registry/svelte/reasoning.svelte'
  import { thought, shortThought } from '../items'

  let streaming = $state(true)
</script>

<div data-slot="stack">
  <Reasoning text={shortThought} streaming={streaming} />
  <div data-slot="controls"><button type="button" onclick={() => (streaming = !streaming)}>Toggle streaming</button></div>
</div>
