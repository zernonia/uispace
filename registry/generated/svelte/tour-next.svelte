<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // On to the next step, or Done on the last. Its children replace the label.
  import type { Snippet } from 'svelte'
  import { getTourContext } from './tour-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getTourContext('Next')
  const controller = context.controller
  let view = $derived(context.state)
</script>

<button type="button" data-slot="tour-next" onclick={() => controller.next()}>
  {#if children}
    {@render children()}
  {:else}
    {view.last ? 'Done' : 'Next'}
  {/if}
</button>
