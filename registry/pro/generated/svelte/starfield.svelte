<script lang="ts">
  // Generated from registry/pro/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
  // Stars rushing past; the pointer steers, and holding it down engages warp.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createStarfield } from '@uiverse/pro/starfield'

  let { color, children }: {
    color?: string
    children?: Snippet
  } = $props()

  const controller = createStarfield({
    color: untrack(() => color),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="starfield" bind:this={root}>
  <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
  <div data-slot="starfield-content">{@render children?.()}</div>
</div>
