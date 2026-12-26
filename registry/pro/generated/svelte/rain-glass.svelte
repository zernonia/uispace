<script lang="ts">
  // Generated from registry/pro/rain-glass/rain-glass.spec.mjs: edit the spec, then run `pnpm generate`.
  // Raindrops sliding down a misted window over blurred city lights; the pointer wipes the mist away.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRainGlass } from '@uispace/pro/rain-glass'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createRainGlass({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'rain-glass', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="rain-glass" data-us="" bind:this={root} class={className}>
  <canvas data-slot="rain-glass-canvas" aria-hidden="true"></canvas>
  <div data-slot="rain-glass-content">{@render children?.()}</div>
</div>
