<script lang="ts">
  // Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.
  import { flushSync, onMount, untrack } from 'svelte'
  import { createSortableList, type SortableItem } from '@uispace/core/sortable-list'

  let { items, onreorder, class: className }: {
    items: SortableItem[]
    onreorder?: (event: { items: SortableItem[]; item: SortableItem; from: number; to: number }) => void
    class?: string
  } = $props()

  const controller = createSortableList({
    items: untrack(() => items),
    onReorder: (event) => onreorder?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'sortable-list', controller: controller })
    controller.mount(root, () => flushSync())
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<ul data-slot="sortable-list" data-us="" bind:this={root} class={className}>
  {#each view.items as item (item.id)}
    <li data-slot="sortable-item" data-id={item.id}>
      <button type="button" data-slot="sortable-handle" aria-label={'Move ' + item.label + ' (Alt+Arrow keys)'}></button>
      {#if item.image}
        <img data-slot="sortable-image" alt="" draggable="false" decoding="async" src={item.image ?? ''} />
      {/if}
      <span data-slot="sortable-label">{item.label}</span>
      {#if item.meta}
        <span data-slot="sortable-meta">{item.meta ?? ''}</span>
      {/if}
    </li>
  {/each}
</ul>
