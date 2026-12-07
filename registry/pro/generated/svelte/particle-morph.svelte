<script lang="ts">
  // Generated from registry/pro/particle-morph/particle-morph.spec.mjs: edit the spec, then run `pnpm generate`.
  // Thousands of particles flowing between a sphere, torus, helix and cube; click for the next shape.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createParticleMorph } from '@uiverse/pro/particle-morph'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createParticleMorph({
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

<div data-slot="particle-morph" bind:this={root}>
  <canvas data-slot="particle-morph-canvas" aria-hidden="true"></canvas>
  <div data-slot="particle-morph-content">{@render children?.()}</div>
</div>
