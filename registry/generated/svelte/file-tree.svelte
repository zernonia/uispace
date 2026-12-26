<script lang="ts">
  // Generated from registry/file-tree/file-tree.spec.mjs: edit the spec, then run `pnpm generate`.
  // Folders and files; folders open with a smooth reveal, arrow keys move and open, Enter picks a file.
  import { onMount, untrack } from 'svelte'
  import { createFileTree, type FileNode } from '@uispace/core/file-tree'

  let { items, onselect, class: className }: {
    items: FileNode[]
    onselect?: (event: { id: string; path: string }) => void
    class?: string
  } = $props()

  const controller = createFileTree({
    items: untrack(() => items),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'file-tree', controller: controller, agent: {'actions':{'choose':'Pick a file: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div role="tree" aria-label="Files" data-slot="file-tree" data-us="" bind:this={root} class={className}>
  {#each view.rows as row (row.id)}
    <button type="button" role="treeitem" data-slot="file-tree-row" data-id={row.id} data-kind={row.folder ? 'folder' : 'file'} data-ext={row.ext} aria-expanded={row.folder ? (row.open ? 'true' : 'false') : undefined} aria-selected={row.selected ? 'true' : 'false'} tabindex={row.tabindex} onclick={() => controller.choose(row.id)} style:--depth={row.depth}>
      <span data-slot="file-tree-icon" aria-hidden="true"></span>
      <span data-slot="file-tree-name">{row.name}</span>
    </button>
  {/each}
</div>
