<script lang="ts">
  // Generated from registry/pro/isometric-city/isometric-city.spec.mjs: edit the spec, then run `pnpm generate`.
  // A block of towers whose windows light up at dusk, turning slowly; the pointer turns it and a click sends a wave of lights.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createIsometricCity } from '@uispace/pro/isometric-city'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createIsometricCity({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'isometric-city', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="isometric-city" data-us="" bind:this={root} class={className}>
  <canvas data-slot="isometric-city-canvas" aria-hidden="true"></canvas>
  <div data-slot="isometric-city-content">{@render children?.()}</div>
</div>
