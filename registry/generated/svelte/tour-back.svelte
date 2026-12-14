<script lang="ts">
  // Generated from registry/tour/tour.spec.mjs: edit the spec, then run `pnpm generate`.
  // Back a step; hidden on the first. Its children are its label.
  import type { Snippet } from 'svelte'
  import { getTourContext } from './tour-context'

  let { children }: {
    children?: Snippet
  } = $props()

  const context = getTourContext('Back')
  const controller = context.controller
  let view = $derived(context.state)
</script>

{#if !view.first}
  <button type="button" data-slot="tour-back" onclick={() => controller.back()}>
    {#if children}
      {@render children()}
    {:else}
      Back
    {/if}
  </button>
{/if}
