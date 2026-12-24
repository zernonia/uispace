<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Reasoning from '@registry/svelte/reasoning.svelte'
  import { thought } from '../items'

  let streaming = $state(false)
</script>

<div class="demo-scene scene-answer">
  <p class="scene-ask">Why does the motion feel the same everywhere?</p>
  <div data-slot="stack">
    <Reasoning text={thought} streaming={streaming} duration={4} />
    <div data-slot="controls"><button type="button" onclick={() => (streaming = !streaming)}>Toggle streaming</button></div>
  </div>
</div>
