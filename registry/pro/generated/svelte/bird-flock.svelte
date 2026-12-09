<script lang="ts">
  // Generated from registry/pro/bird-flock/bird-flock.spec.mjs: edit the spec, then run `pnpm generate`.
  // A murmuration of paper birds wheeling across a dusk sky; the flock chases the pointer and startles on a click.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBirdFlock } from '@uiverse/pro/bird-flock'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createBirdFlock({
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

<div data-slot="bird-flock" bind:this={root}>
  <canvas data-slot="bird-flock-canvas" aria-hidden="true"></canvas>
  <div data-slot="bird-flock-content">{@render children?.()}</div>
</div>
