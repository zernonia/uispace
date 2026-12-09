<script lang="ts">
  // Generated from registry/pro/point-wave/point-wave.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sea of glowing points rolling in waves; a swell rises under the pointer and each click drops a spreading ring.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPointWave } from '@uiverse/pro/point-wave'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createPointWave({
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

<div data-slot="point-wave" bind:this={root}>
  <canvas data-slot="point-wave-canvas" aria-hidden="true"></canvas>
  <div data-slot="point-wave-content">{@render children?.()}</div>
</div>
