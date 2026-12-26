<script lang="ts">
  // Generated from registry/pin-list/pin-list.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pin an item and it flies up into the pinned group (unpin sends it back), with the rest making room.
  import { onMount, untrack } from 'svelte'
  import { createPinList, type PinItem } from '@uispace/core/pin-list'

  let { items, onpinchange, class: className }: {
    items: PinItem[]
    onpinchange?: (event: { item: PinItem; pinned: boolean }) => void
    class?: string
  } = $props()

  const controller = createPinList({
    items: untrack(() => items),
    onPinChange: (event) => onpinchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pin-list', controller: controller, agent: {'actions':{'toggle':'Pin or unpin an item: pass its id.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="pin-list" data-us="" bind:this={root} class={className}>
  {#if view.pinned.length}
    <p data-slot="pin-list-heading">Pinned</p>
  {/if}
  <ul data-slot="pin-list-group" data-group="pinned">
    {#each view.pinned as item (item.id)}
      <li data-slot="pin-list-item" data-pinned="" data-id={item.id}>
        <div data-slot="pin-list-text"><b>{item.title}</b><small>{item.meta ?? ''}</small></div>
        <button type="button" data-slot="pin-list-pin" aria-pressed="true" aria-label={'Unpin ' + item.title} onclick={() => controller.toggle(item.id)}></button>
      </li>
    {/each}
  </ul>
  <p data-slot="pin-list-heading">All</p>
  <ul data-slot="pin-list-group" data-group="rest">
    {#each view.rest as item (item.id)}
      <li data-slot="pin-list-item" data-id={item.id}>
        <div data-slot="pin-list-text"><b>{item.title}</b><small>{item.meta ?? ''}</small></div>
        <button type="button" data-slot="pin-list-pin" aria-pressed="false" aria-label={'Pin ' + item.title} onclick={() => controller.toggle(item.id)}></button>
      </li>
    {/each}
  </ul>
</div>
