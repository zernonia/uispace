<script lang="ts">
  // Generated from registry/pro/galaxy/galaxy.spec.mjs: edit the spec, then run `pnpm generate`.
  // A spiral galaxy of glowing stars, inner ones orbiting faster; the pointer tilts the disc.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGalaxy } from '@uiverse/pro/galaxy'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createGalaxy({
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

<div data-slot="galaxy" bind:this={root}>
  <canvas data-slot="galaxy-canvas" aria-hidden="true"></canvas>
  <div data-slot="galaxy-content">{@render children?.()}</div>
</div>
