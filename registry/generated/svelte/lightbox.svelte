<script lang="ts">
  // Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
  // A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.
  import { flushSync, onMount, untrack, type Snippet } from 'svelte'
  import { createLightbox, type LightboxItem } from '@uiverse/core/lightbox'

  let { items, onopenchange }: {
    items: LightboxItem[]
    onopenchange?: (event: { item: LightboxItem; open: boolean }) => void
  } = $props()

  const controller = createLightbox({
    items: untrack(() => items),
    onOpenChange: (event) => onopenchange?.(event),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    controller.mount(root, () => flushSync())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="lightbox" bind:this={root}>
  <div data-slot="lightbox-grid">
    {#each state.items as item (item.id)}
      <div data-slot="lightbox-cell" data-id={item.id}>
        {#if !state.isOpen || state.current.id !== item.id}
          <button type="button" data-slot="lightbox-tile" aria-label={item.title} onclick={() => controller.open(item.id)} style:--lightbox-color={item.color}>
            {#if item.src}
              <img alt draggable="false" src={item.src} />
            {/if}
          </button>
        {/if}
      </div>
    {/each}
  </div>
  {#if state.isOpen}
    <div data-slot="lightbox-overlay">
      <div data-slot="lightbox-backdrop" onclick={() => controller.close()}></div>
      <figure data-slot="lightbox-photo" style:--lightbox-color={state.current.color}>
        {#if state.current.src}
          <img draggable="false" src={state.current.src} alt={state.current.title} />
        {/if}
        <figcaption data-slot="lightbox-caption">{state.current.title}</figcaption>
      </figure>
      <button type="button" data-slot="lightbox-close" aria-label="Close" onclick={() => controller.close()}>×</button>
    </div>
  {/if}
</div>
