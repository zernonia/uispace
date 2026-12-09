<script lang="ts">
  // Generated from registry/pro/neon-rings/neon-rings.spec.mjs: edit the spec, then run `pnpm generate`.
  // Glowing rings receding like a tunnel of light; the tunnel bends toward the pointer and a click sends a pulse down it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNeonRings } from '@uiverse/pro/neon-rings'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createNeonRings({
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

<div data-slot="neon-rings" bind:this={root}>
  <canvas data-slot="neon-rings-canvas" aria-hidden="true"></canvas>
  <div data-slot="neon-rings-content">{@render children?.()}</div>
</div>
