<script lang="ts">
  // Generated from registry/coverflow/coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
  // Covers in 3D: drag or flick to browse and it lands on the cover the throw carries it to; click one or use the arrow keys.
  import { onMount, untrack } from 'svelte'
  import { createCoverflow, type CoverflowItem } from '@uispace/core/coverflow'

  let { items, onchange, class: className }: {
    items: CoverflowItem[]
    onchange?: (event: { item: CoverflowItem; index: number }) => void
    class?: string
  } = $props()

  const controller = createCoverflow({
    items: untrack(() => items),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'coverflow', controller: controller, agent: {'actions':{'go':'Bring a cover to the front by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div data-slot="coverflow" tabindex="0" role="group" aria-roledescription="carousel" data-us="" bind:this={root} class={className}>
  <div data-slot="coverflow-stage">
    {#each view.items as item (item.id)}
      <div data-slot="coverflow-item" role="group" aria-roledescription="slide" data-id={item.id} aria-label={item.title} style:--coverflow-color={item.color}>
        {#if item.image}
          <img data-slot="coverflow-image" alt="" draggable="false" decoding="async" src={item.image} />
        {/if}
        <span data-slot="coverflow-title">{item.title}</span>
      </div>
    {/each}
  </div>
  <p data-slot="coverflow-caption" aria-live="polite">{view.current.title}</p>
</div>
