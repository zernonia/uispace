<script lang="ts">
  // Generated from registry/halftone/halftone.spec.mjs: edit the spec, then run `pnpm generate`.
  // Print-style dots whose size follows a slow gradient and swells into a lens around the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHalftone } from '@uispace/scenes/halftone'

  let { color, children, class: className }: {
    color?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createHalftone({
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'halftone', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="halftone" data-us="" bind:this={root} class={className}>
  <canvas data-slot="halftone-canvas" aria-hidden="true"></canvas>
  <div data-slot="halftone-content">{@render children?.()}</div>
</div>
