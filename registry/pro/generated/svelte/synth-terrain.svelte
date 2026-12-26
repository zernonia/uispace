<script lang="ts">
  // Generated from registry/pro/synth-terrain/synth-terrain.spec.mjs: edit the spec, then run `pnpm generate`.
  // An endless wireframe landscape rolling toward a striped sun; the pointer steers, holding speeds up.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSynthTerrain } from '@uispace/pro/synth-terrain'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSynthTerrain({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'synth-terrain', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="synth-terrain" data-us="" bind:this={root} class={className}>
  <canvas data-slot="synth-terrain-canvas" aria-hidden="true"></canvas>
  <div data-slot="synth-terrain-content">{@render children?.()}</div>
</div>
