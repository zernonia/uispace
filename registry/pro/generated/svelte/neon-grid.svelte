<script lang="ts">
  // Generated from registry/pro/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNeonGrid } from '@uiverse/pro/neon-grid'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createNeonGrid({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="neon-grid" bind:this={root}>
  <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
  <div data-slot="neon-grid-content">{@render children?.()}</div>
</div>
