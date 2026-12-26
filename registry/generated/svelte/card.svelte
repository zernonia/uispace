<script lang="ts">
  // Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A surface with a header (title, description, action), content and a footer.
  import { onMount, type Snippet } from 'svelte'
  import { createCard } from '@uispace/core/card'

  let { title, description, action, children, footer, class: className }: {
    title?: Snippet
    description?: Snippet
    action?: Snippet
    children?: Snippet
    footer?: Snippet
    class?: string
  } = $props()

  const controller = createCard({
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'card', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="card" data-us="" bind:this={root} class={className}>
  <div data-slot="card-header">
    <div data-slot="card-title">{@render title?.()}</div>
    <div data-slot="card-description">{@render description?.()}</div>
    <div data-slot="card-action">{@render action?.()}</div>
  </div>
  <div data-slot="card-content">{@render children?.()}</div>
  <div data-slot="card-footer">{@render footer?.()}</div>
</div>
