<script lang="ts">
  // Generated from registry/shine-border/shine-border.spec.mjs: edit the spec, then run `pnpm generate`.
  // A light that runs around the border of whatever is inside.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createShineBorder } from '@uiverse/core/shine-border'

  let { children }: {
    children?: Snippet
  } = $props()

  const controller = createShineBorder({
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

<div data-slot="shine-border" bind:this={root}>
  <div data-slot="shine-border-content">{@render children?.()}</div>
</div>
