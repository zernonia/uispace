<script lang="ts">
  // Generated from registry/pro/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
  // An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTopography } from '@uiverse/pro/topography'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createTopography({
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

<div data-slot="topography" bind:this={root}>
  <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
  <div data-slot="topography-content">{@render children?.()}</div>
</div>
