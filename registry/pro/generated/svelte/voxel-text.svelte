<script lang="ts">
  // Generated from registry/pro/voxel-text/voxel-text.spec.mjs: edit the spec, then run `pnpm generate`.
  // Your word built from glossy blocks that tumble in and lock into place; the pointer pushes blocks aside and a click blows the word apart.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVoxelText } from '@uispace/pro/voxel-text'

  let { colors, speed, text, children, class: className }: {
    colors?: string[]
    speed?: number
    text?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createVoxelText({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
    text: untrack(() => text),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  $effect(() => controller.setText(text))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voxel-text', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="voxel-text" data-us="" bind:this={root} class={className}>
  <canvas data-slot="voxel-text-canvas" aria-hidden="true"></canvas>
  <div data-slot="voxel-text-content">{@render children?.()}</div>
</div>
