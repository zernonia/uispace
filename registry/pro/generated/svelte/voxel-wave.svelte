<script lang="ts">
  // Generated from registry/pro/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
  // A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVoxelWave } from '@uiverse/pro/voxel-wave'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createVoxelWave({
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

<div data-slot="voxel-wave" bind:this={root}>
  <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
  <div data-slot="voxel-wave-content">{@render children?.()}</div>
</div>
