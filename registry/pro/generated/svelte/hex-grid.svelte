<script lang="ts">
  // Generated from registry/pro/hex-grid/hex-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A honeycomb lighting up in slow waves; cells glow near the pointer and a click sends a shockwave.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHexGrid } from '@uispace/pro/hex-grid'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createHexGrid({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'hex-grid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="hex-grid" data-us="" bind:this={root} class={className}>
  <canvas data-slot="hex-grid-canvas" aria-hidden="true"></canvas>
  <div data-slot="hex-grid-content">{@render children?.()}</div>
</div>
