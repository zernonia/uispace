<script lang="ts">
  // Generated from registry/sortable-list/sortable-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Drag a row by its handle; the others slide aside, and everything springs into its new place. Alt+Arrow moves a row too.
  import { flushSync, onMount, untrack, type Snippet } from 'svelte'
  import { createSortableList, type SortableItem } from '@uiverse/core/sortable-list'

  let { items, onreorder }: {
    items: SortableItem[]
    onreorder?: (event: { items: SortableItem[]; item: SortableItem; from: number; to: number }) => void
  } = $props()

  const controller = createSortableList({
    items: untrack(() => items),
    onReorder: (event) => onreorder?.(event),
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

<ul data-slot="sortable-list" bind:this={root}>
  {#each state.items as item (item.id)}
    <li data-slot="sortable-item" data-id={item.id}>
      <button type="button" data-slot="sortable-handle" aria-label={'Move ' + item.label + ' (Alt+Arrow keys)'}></button>
      <span data-slot="sortable-label">{item.label}</span>
    </li>
  {/each}
</ul>
