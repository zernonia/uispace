<script lang="ts">
  // Generated from registry/pro/dither-gradient/dither-gradient.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glowing gradient through an 8x8 ordered dither in retro pixels; the pointer is a spotlight.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDitherGradient } from '@uispace/pro/dither-gradient'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createDitherGradient({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dither-gradient', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="dither-gradient" data-us="" bind:this={root} class={className}>
  <canvas data-slot="dither-gradient-canvas" aria-hidden="true"></canvas>
  <div data-slot="dither-gradient-content">{@render children?.()}</div>
</div>
