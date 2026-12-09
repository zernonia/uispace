<script lang="ts">
  // Generated from registry/pro/glass-cubes/glass-cubes.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rounded glass cubes tumbling in studio light; they drift away from the pointer and scatter on a click.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGlassCubes } from '@uiverse/pro/glass-cubes'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createGlassCubes({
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

<div data-slot="glass-cubes" bind:this={root}>
  <canvas data-slot="glass-cubes-canvas" aria-hidden="true"></canvas>
  <div data-slot="glass-cubes-content">{@render children?.()}</div>
</div>
