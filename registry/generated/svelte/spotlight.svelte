<script lang="ts">
  // Generated from registry/spotlight/spotlight.spec.mjs: edit the spec, then run `pnpm generate`.
  // A grid of cards a soft light follows across, lighting borders and surfaces as it passes.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSpotlight, type SpotlightItem } from '@uiverse/core/spotlight'

  let { items }: {
    items: SpotlightItem[]
  } = $props()

  const controller = createSpotlight({
    items: untrack(() => items),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="spotlight" bind:this={root}>
  {#each state.items as item (item.id)}
    <article data-slot="spotlight-card">
      <h3 data-slot="spotlight-title">{item.title}</h3>
      {#if item.body}
        <p data-slot="spotlight-body">{item.body}</p>
      {/if}
    </article>
  {/each}
</div>
