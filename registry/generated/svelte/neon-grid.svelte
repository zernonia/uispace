<script lang="ts">
  // Generated from registry/neon-grid/neon-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glowing floor grid to the horizon; it lights up near the pointer and a click sends a ring across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createNeonGrid } from '@uispace/scenes/neon-grid'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createNeonGrid({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'neon-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="neon-grid" data-us="" bind:this={root} class={className}>
  <canvas data-slot="neon-grid-canvas" aria-hidden="true"></canvas>
  <div data-slot="neon-grid-content">{@render children?.()}</div>
</div>
