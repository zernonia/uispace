<script lang="ts">
  // Generated from registry/item/item.spec.mjs: edit the spec, then run `pnpm generate`.
  // A row with media, a title and description, and actions, for lists, settings and results.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createItem } from '@uispace/core/item'

  let { variant, media, title, children, actions, class: className }: {
    variant?: 'default' | 'outline' | 'muted'
    media?: Snippet
    title?: Snippet
    children?: Snippet
    actions?: Snippet
    class?: string
  } = $props()

  const controller = createItem({
    variant: untrack(() => variant),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setVariant(variant))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'item', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="item" data-us="" bind:this={root} data-variant={view.variant ?? 'outline'} class={className}>
  <div data-slot="item-media">{@render media?.()}</div>
  <div data-slot="item-content">
    <div data-slot="item-title">{@render title?.()}</div>
    <div data-slot="item-description">{@render children?.()}</div>
  </div>
  <div data-slot="item-actions">{@render actions?.()}</div>
</div>
