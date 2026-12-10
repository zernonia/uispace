<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import Loader from '@registry/svelte/loader.svelte'
  import { LOADER_CYCLE } from '../items'

  let variant = $state('dynamic-island')
</script>

<div class="demo-scene scene-loaders scene-cycle">
  <span class="scene-who"><b>Generating your report</b><small>Usually under a minute</small></span>
  <Loader variant={variant} />
</div>
