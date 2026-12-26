<script lang="ts">
  // Generated from registry/starfield/starfield.spec.mjs: edit the spec, then run `pnpm generate`.
  // Stars rushing past; the pointer steers, and holding it down engages warp.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createStarfield } from '@uispace/scenes/starfield'

  let { color, children, class: className }: {
    color?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createStarfield({
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'starfield', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="starfield" data-us="" bind:this={root} class={className}>
  <canvas data-slot="starfield-canvas" aria-hidden="true"></canvas>
  <div data-slot="starfield-content">{@render children?.()}</div>
</div>
