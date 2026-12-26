<script lang="ts">
  // Generated from registry/pro/globe/globe.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL globe of dots that turns on its own; drag to spin it and it keeps your spin before easing back.
  import { onMount, untrack } from 'svelte'
  import { createGlobe } from '@uispace/pro/globe'

  let { color, speed, class: className }: {
    color?: string
    speed?: number
    class?: string
  } = $props()

  const controller = createGlobe({
    color: untrack(() => color),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'globe', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="globe" role="img" aria-label="A spinning globe" data-us="" bind:this={root} class={className}>
  <canvas data-slot="globe-canvas" aria-hidden="true"></canvas>
</div>
