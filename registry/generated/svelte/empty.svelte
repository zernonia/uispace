<script lang="ts">
  // Generated from registry/empty/empty.spec.mjs: edit the spec, then run `pnpm generate`.
  // The state shown when there is nothing yet: an icon, a title, a line and actions.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createEmpty } from '@uiverse/core/empty'

  let { icon, title, children, actions }: {
    icon?: Snippet
    title?: Snippet
    children?: Snippet
    actions?: Snippet
  } = $props()

  const controller = createEmpty({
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

<div data-slot="empty" bind:this={root}>
  <div data-slot="empty-media" aria-hidden="true">{@render icon?.()}</div>
  <div data-slot="empty-title">{@render title?.()}</div>
  <div data-slot="empty-description">{@render children?.()}</div>
  <div data-slot="empty-actions">{@render actions?.()}</div>
</div>
