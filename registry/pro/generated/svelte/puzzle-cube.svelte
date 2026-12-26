<script lang="ts">
  // Generated from registry/pro/puzzle-cube/puzzle-cube.spec.mjs: edit the spec, then run `pnpm generate`.
  // A 3×3 twisty cube turning one layer at a time on its own; the pointer turns the cube and a click twists faster.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPuzzleCube } from '@uispace/pro/puzzle-cube'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createPuzzleCube({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'puzzle-cube', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="puzzle-cube" data-us="" bind:this={root} class={className}>
  <canvas data-slot="puzzle-cube-canvas" aria-hidden="true"></canvas>
  <div data-slot="puzzle-cube-content">{@render children?.()}</div>
</div>
