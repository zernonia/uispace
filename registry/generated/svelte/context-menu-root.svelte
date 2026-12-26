<script lang="ts">
  // Generated from registry/context-menu/context-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // The context menu as parts: holds the menu, and reports the item picked (`select`). Put a Target and a Content inside.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createContextMenu, type MenuEntry } from '@uispace/core/context-menu'
  import { setContextMenuContext } from './context-menu-context'

  let { items, onselect, children, class: className }: {
    items?: MenuEntry[]
    onselect?: (event: { item: MenuEntry }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createContextMenu({
    items: untrack(() => items),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement
  setContextMenuContext({ controller, get state() { return (view) } })

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'context-menu', controller: controller, agent: {'actions':{'select':'Choose a menu item: pass its id.','close':'Close the menu.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="context-menu" data-us="" bind:this={root} class={className}>{@render children?.()}</div>
