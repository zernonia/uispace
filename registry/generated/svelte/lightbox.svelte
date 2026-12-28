<script lang="ts">
  // Generated from registry/lightbox/lightbox.spec.mjs: edit the spec, then run `pnpm generate`.
  // A grid of photos; one opens by growing out of its tile, and drags away to shrink back into it.
  import { flushSync, onMount, untrack } from 'svelte'
  import { createLightbox, type LightboxItem } from '@uispace/core/lightbox'

  let { items, onopenchange, class: className }: {
    items: LightboxItem[]
    onopenchange?: (event: { item: LightboxItem; open: boolean }) => void
    class?: string
  } = $props()

  const controller = createLightbox({
    items: untrack(() => items),
    onOpenChange: (event) => onopenchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lightbox', controller: controller, agent: {'actions':{'open':'Open one item large: pass its id.','close':'Close the lightbox.'}} })
    controller.mount(root, () => flushSync())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="lightbox" data-us="" bind:this={root} class={className}>
  <div data-slot="lightbox-grid">
    {#each view.items as item (item.id)}
      <div data-slot="lightbox-cell" data-id={item.id}>
        {#if !view.isOpen || view.current.id !== item.id}
          <button type="button" data-slot="lightbox-tile" aria-label={item.title} onclick={() => controller.open(item.id)} style:--lightbox-color={item.color}>
            {#if item.src}
              <img alt="" draggable="false" src={item.src} />
            {/if}
          </button>
        {/if}
      </div>
    {/each}
  </div>
  {#if view.isOpen}
    <div data-slot="lightbox-overlay" role="dialog" aria-modal="true" aria-label={view.current.title}>
      <div data-slot="lightbox-backdrop" aria-hidden="true" onclick={() => controller.close()}></div>
      <figure data-slot="lightbox-photo" style:--lightbox-color={view.current.color}>
        {#if view.current.src}
          <img draggable="false" src={view.current.src} alt={view.current.title} />
        {/if}
        <figcaption data-slot="lightbox-caption">{view.current.title}</figcaption>
      </figure>
      <button type="button" data-slot="lightbox-close" aria-label="Close" onclick={() => controller.close()}>×</button>
    </div>
  {/if}
</div>
