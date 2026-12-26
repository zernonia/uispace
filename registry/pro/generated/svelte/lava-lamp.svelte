<script lang="ts">
  // Generated from registry/pro/lava-lamp/lava-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
  // A retro lava lamp whose glowing wax rises, stretches and sinks inside the glass; the pointer warms it and a click sends up a big blob.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLavaLamp } from '@uispace/pro/lava-lamp'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLavaLamp({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lava-lamp', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="lava-lamp" data-us="" bind:this={root} class={className}>
  <canvas data-slot="lava-lamp-canvas" aria-hidden="true"></canvas>
  <div data-slot="lava-lamp-content">{@render children?.()}</div>
</div>
