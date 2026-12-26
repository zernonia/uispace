<script lang="ts">
  // Generated from registry/voxel-wave/voxel-wave.spec.mjs: edit the spec, then run `pnpm generate`.
  // A field of little cubes rising and falling in a wave; cubes jump under the pointer and a click rolls a ripple outward.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVoxelWave } from '@uispace/scenes/voxel-wave'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createVoxelWave({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voxel-wave', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="voxel-wave" data-us="" bind:this={root} class={className}>
  <canvas data-slot="voxel-wave-canvas" aria-hidden="true"></canvas>
  <div data-slot="voxel-wave-content">{@render children?.()}</div>
</div>
