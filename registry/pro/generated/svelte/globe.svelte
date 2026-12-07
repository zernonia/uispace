<script lang="ts">
  // Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGlobe } from '@uiverse/pro/globe'

  let { color, speed }: {
    color?: string
    speed?: number
  } = $props()

  const controller = createGlobe({
    color: untrack(() => color),
    speed: untrack(() => speed),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="globe" role="img" aria-label="A spinning globe" bind:this={root}>
  <canvas data-slot="globe-canvas" aria-hidden="true"></canvas>
</div>
