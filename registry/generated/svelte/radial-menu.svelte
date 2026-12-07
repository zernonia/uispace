<script lang="ts">
  // Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // A round button that fans its actions out in an arc, one after another.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRadialMenu, type RadialItem } from '@uiverse/core/radial-menu'

  let { items, onselect }: {
    items: RadialItem[]
    onselect?: (event: { item: RadialItem }) => void
  } = $props()

  const controller = createRadialMenu({
    items: untrack(() => items),
    onSelect: (event) => onselect?.(event),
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

<div data-slot="radial-menu" bind:this={root} data-open={state.open ? '' : undefined}>
  {#each state.items as item (item.id)}
    <button type="button" data-slot="radial-menu-item" aria-label={item.label} title={item.label} tabindex={state.open ? 0 : -1} onclick={() => controller.select(item.id)} style:--angle={item.angle} style:--i={item.i}>{item.icon}</button>
  {/each}
  <button type="button" data-slot="radial-menu-trigger" aria-label="Actions" aria-expanded={state.open ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
</div>
