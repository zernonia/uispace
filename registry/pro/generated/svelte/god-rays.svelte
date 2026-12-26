<script lang="ts">
  // Generated from registry/pro/god-rays/god-rays.spec.mjs: edit the spec, then run `pnpm generate`.
  // Shafts of light breaking through a drifting canopy with dust in the beams; the pointer moves the light.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createGodRays } from '@uispace/pro/god-rays'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createGodRays({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'god-rays', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="god-rays" data-us="" bind:this={root} class={className}>
  <canvas data-slot="god-rays-canvas" aria-hidden="true"></canvas>
  <div data-slot="god-rays-content">{@render children?.()}</div>
</div>
