<script lang="ts">
  // Generated from registry/pro/puzzle-cube/puzzle-cube.spec.mjs: edit the spec, then run `pnpm generate`.
  // A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPuzzleCube } from '@uiverse/pro/puzzle-cube'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createPuzzleCube({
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

<div data-slot="puzzle-cube" bind:this={root}>
  <canvas data-slot="puzzle-cube-canvas" aria-hidden="true"></canvas>
  <div data-slot="puzzle-cube-content">{@render children?.()}</div>
</div>
