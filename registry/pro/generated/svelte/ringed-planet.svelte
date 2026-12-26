<script lang="ts">
  // Generated from registry/pro/ringed-planet/ringed-planet.spec.mjs: edit the spec, then run `pnpm generate`.
  // A banded gas giant with a wide ring of dust and ice; the pointer tilts the view and holding spins the rings faster.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRingedPlanet } from '@uispace/pro/ringed-planet'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createRingedPlanet({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ringed-planet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="ringed-planet" data-us="" bind:this={root} class={className}>
  <canvas data-slot="ringed-planet-canvas" aria-hidden="true"></canvas>
  <div data-slot="ringed-planet-content">{@render children?.()}</div>
</div>
