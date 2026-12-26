<script lang="ts">
  // Generated from registry/pro/horizon-sun/horizon-sun.spec.mjs: edit the spec, then run `pnpm generate`.
  // A low sun over still water at dusk, its reflection broken into ripples; the sun follows the pointer along the horizon and flares when held.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createHorizonSun } from '@uispace/pro/horizon-sun'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createHorizonSun({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'horizon-sun', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="horizon-sun" data-us="" bind:this={root} class={className}>
  <canvas data-slot="horizon-sun-canvas" aria-hidden="true"></canvas>
  <div data-slot="horizon-sun-content">{@render children?.()}</div>
</div>
