<script lang="ts">
  // Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVoxelText } from '@uiverse/pro/voxel-text'

  let { colors, speed, text, children }: {
    colors?: string[]
    speed?: number
    text?: string
    children?: Snippet
  } = $props()

  const controller = createVoxelText({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
    text: untrack(() => text),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setText(text))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="voxel-text" bind:this={root}>
  <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
  <div data-slot="voxel-text-content">{@render children?.()}</div>
</div>
