<script lang="ts">
  // Generated from registry/dock/dock.spec.mjs: edit the spec, then run `pnpm generate`.
  // A macOS-style dock: icons swell as the pointer passes and push their neighbours aside; a click bounces.
  import { onMount, untrack } from 'svelte'
  import { createDock, type DockItem } from '@uispace/core/dock'

  let { items, onselect, class: className }: {
    items: DockItem[]
    onselect?: (event: { item: DockItem }) => void
    class?: string
  } = $props()

  const controller = createDock({
    items: untrack(() => items),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dock', controller: controller, agent: {'actions':{'select':'Choose a dock item: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<nav data-slot="dock" data-us="" bind:this={root} class={className}>
  {#each view.items as item (item.id)}
    <button type="button" data-slot="dock-item" data-id={item.id} aria-label={item.label} onclick={() => controller.select(item.id)} style:--dock-color={item.color}>
      <span data-slot="dock-icon" aria-hidden="true">{item.icon}</span>
      <span data-slot="dock-label" aria-hidden="true">{item.label}</span>
    </button>
  {/each}
</nav>
