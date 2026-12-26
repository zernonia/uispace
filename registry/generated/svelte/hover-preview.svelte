<script lang="ts">
  // Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
  // A list whose rows show a preview card that trails the pointer and leans with its speed.
  import { onMount, untrack } from 'svelte'
  import { createHoverPreview, type PreviewItem } from '@uispace/core/hover-preview'

  let { items, class: className }: {
    items: PreviewItem[]
    class?: string
  } = $props()

  const controller = createHoverPreview({
    items: untrack(() => items),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hover-preview', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="hover-preview" data-us="" bind:this={root} class={className}>
  <ul data-slot="hover-preview-list">
    {#each view.items as item (item.id)}
      <li data-slot="hover-preview-item" data-id={item.id} data-active={view.active?.id === item.id ? '' : undefined}>
        <span data-slot="hover-preview-title">{item.title}</span>
        {#if item.meta}
          <span data-slot="hover-preview-meta">{item.meta}</span>
        {/if}
      </li>
    {/each}
  </ul>
  <div data-slot="hover-preview-card" aria-hidden="true" data-open={view.open ? '' : undefined} style:--preview-color={view.current.color}>
    {#if view.current.image}
      <img data-slot="hover-preview-image" alt="" draggable="false" decoding="async" src={view.current.image} />
    {/if}
    <span data-slot="hover-preview-label">{view.current.title}</span>
  </div>
</div>
