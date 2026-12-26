<script lang="ts">
  // Generated from registry/gradient-mesh/gradient-mesh.spec.mjs: edit the spec, then run `pnpm generate`.
  // Soft blobs of the theme colours drifting and folding together with fine grain; one follows the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGradientMesh } from '@uispace/scenes/gradient-mesh'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createGradientMesh({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gradient-mesh', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="gradient-mesh" data-us="" bind:this={root} class={className}>
  <canvas data-slot="gradient-mesh-canvas" aria-hidden="true"></canvas>
  <div data-slot="gradient-mesh-content">{@render children?.()}</div>
</div>
