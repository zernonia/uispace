<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // Ends the tour early (`finish` reports it not completed).
  import type { Snippet } from 'svelte'
  import { getTourContext } from './tour-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getTourContext('Skip')
  const controller = context.controller
</script>

<button type="button" data-slot="tour-skip" onclick={() => controller.close()}>
  {#if children}
    {@render children()}
  {:else}
    Skip
  {/if}
</button>
