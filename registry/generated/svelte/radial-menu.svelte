<script lang="ts">
  // Generated from registry/radial-menu/radial-menu.spec.mjs: edit the spec, then run `pnpm generate`.
  // A round button that fans its actions out in an arc, one after another.
  import { onMount, untrack } from 'svelte'
  import { createRadialMenu, type RadialItem } from '@uispace/core/radial-menu'

  let { items, onselect, class: className }: {
    items: RadialItem[]
    onselect?: (event: { item: RadialItem }) => void
    class?: string
  } = $props()

  const controller = createRadialMenu({
    items: untrack(() => items),
    onSelect: (event) => onselect?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'radial-menu', controller: controller, agent: {'actions':{'toggle':'Fan the actions out, or fold them back.','select':'Choose an action: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="radial-menu" data-us="" bind:this={root} data-open={view.open ? '' : undefined} class={className}>
  {#each view.items as item (item.id)}
    <button type="button" data-slot="radial-menu-item" aria-label={item.label} title={item.label} tabindex={view.open ? 0 : -1} onclick={() => controller.select(item.id)} style:--angle={item.angle} style:--i={item.i}>{item.icon}</button>
  {/each}
  <button type="button" data-slot="radial-menu-trigger" aria-label="Actions" aria-expanded={view.open ? 'true' : 'false'} onclick={() => controller.toggle()}></button>
</div>
