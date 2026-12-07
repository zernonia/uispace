<script lang="ts">
  // Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBreathingSphere } from '@uiverse/pro/breathing-sphere'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createBreathingSphere({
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

<div data-slot="breathing-sphere" bind:this={root}>
  <canvas data-slot="breathing-sphere-canvas" aria-hidden="true"></canvas>
  <div data-slot="breathing-sphere-content">{@render children?.()}</div>
</div>
