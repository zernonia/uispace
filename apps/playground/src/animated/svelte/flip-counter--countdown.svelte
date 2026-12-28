<script lang="ts">
  // Generated from the spec demo: edit registry spec, then run `pnpm generate`.
  import FlipCounter from '@registry/svelte/flip-counter.svelte'
  import { newYear } from '../items'

  let raised = $state(18460)
</script>

<div class="demo-scene scene-flips">
  <span class="scene-who"><b>Until the new year</b><small>By this device’s clock</small></span>
  <FlipCounter label={'Until the new year'} to={newYear} />
</div>
