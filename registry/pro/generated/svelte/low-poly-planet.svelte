<script lang="ts">
  // Generated from registry/pro/low-poly-planet/low-poly-planet.spec.mjs: edit the spec, then run `pnpm generate`.
  // A faceted little world with seas, peaks, clouds and an atmosphere; the pointer turns it, holding spins it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLowPolyPlanet } from '@uispace/pro/low-poly-planet'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLowPolyPlanet({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'low-poly-planet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="low-poly-planet" data-us="" bind:this={root} class={className}>
  <canvas data-slot="low-poly-planet-canvas" aria-hidden="true"></canvas>
  <div data-slot="low-poly-planet-content">{@render children?.()}</div>
</div>
