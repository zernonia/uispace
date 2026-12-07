<script lang="ts">
  // Generated from registry/hover-preview/hover-preview.spec.mjs: edit the spec, then run `pnpm generate`.
  // A list whose rows show a preview card that trails the pointer and leans with its speed.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHoverPreview, type PreviewItem } from '@uiverse/core/hover-preview'

  let { items }: {
    items: PreviewItem[]
  } = $props()

  const controller = createHoverPreview({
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

<div data-slot="hover-preview" bind:this={root}>
  <ul data-slot="hover-preview-list">
    {#each state.items as item (item.id)}
      <li data-slot="hover-preview-item" data-id={item.id} data-active={state.active?.id === item.id ? '' : undefined}>
        <span data-slot="hover-preview-title">{item.title}</span>
        {#if item.meta}
          <span data-slot="hover-preview-meta">{item.meta}</span>
        {/if}
      </li>
    {/each}
  </ul>
  <div data-slot="hover-preview-card" aria-hidden="true" data-open={state.open ? '' : undefined} style:--preview-color={state.current.color}>{state.current.title}</div>
</div>
