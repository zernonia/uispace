<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Loader from '@registry/svelte/loader.svelte'
  import { LOADER_CYCLE } from '../items'

  let variant = $state('bounce-dots')
</script>

<div class="demo-scene scene-loaders scene-cycle">
  <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
  <div data-slot="stack">
    <Loader variant={variant} size={'lg'} />
    <div data-slot="controls"><button type="button" onclick={() => (variant = LOADER_CYCLE[(LOADER_CYCLE.indexOf(variant) + 1) % LOADER_CYCLE.length])}>Next style</button></div>
  </div>
</div>
