<script lang="ts">
  // Generated from registry/pro/pendulum-wave/pendulum-wave.spec.mjs: edit the spec, then run `pnpm generate`.
  // A row of pendulums of slightly different lengths drifting in and out of step into snakes, waves and chaos; a click lets them all go again.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPendulumWave } from '@uispace/pro/pendulum-wave'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createPendulumWave({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'pendulum-wave', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="pendulum-wave" data-us="" bind:this={root} class={className}>
  <canvas data-slot="pendulum-wave-canvas" aria-hidden="true"></canvas>
  <div data-slot="pendulum-wave-content">{@render children?.()}</div>
</div>
