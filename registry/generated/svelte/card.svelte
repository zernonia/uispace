<script lang="ts">
  // Generated from registry/card/card.spec.mjs: edit the spec, then run `pnpm generate`.
  // A surface with a header (title, description, action), content and a footer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCard } from '@uiverse/core/card'

  let { title, description, action, children, footer }: {
    title?: Snippet
    description?: Snippet
    action?: Snippet
    children?: Snippet
    footer?: Snippet
  } = $props()

  const controller = createCard({
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="card" bind:this={root}>
  <div data-slot="card-header">
    <div data-slot="card-title">{@render title?.()}</div>
    <div data-slot="card-description">{@render description?.()}</div>
    <div data-slot="card-action">{@render action?.()}</div>
  </div>
  <div data-slot="card-content">{@render children?.()}</div>
  <div data-slot="card-footer">{@render footer?.()}</div>
</div>
