<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // A button that starts the tour, shown while it isn’t running. Its children are its label.
  import type { Snippet } from 'svelte'
  import { getTourContext } from './tour-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getTourContext('Start')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if !view.open}
  <button type="button" data-slot="tour-start" onclick={() => controller.start()}>
    {#if children}
      {@render children()}
    {:else}
      Take the tour
    {/if}
  </button>
{/if}
