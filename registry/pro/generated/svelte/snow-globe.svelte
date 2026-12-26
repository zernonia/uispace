<script lang="ts">
  // Generated from registry/pro/snow-globe/snow-globe.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glass globe around a tiny winter forest with snow drifting down; click to shake it and watch the snow settle.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSnowGlobe } from '@uispace/pro/snow-globe'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createSnowGlobe({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'snow-globe', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="snow-globe" data-us="" bind:this={root} class={className}>
  <canvas data-slot="snow-globe-canvas" aria-hidden="true"></canvas>
  <div data-slot="snow-globe-content">{@render children?.()}</div>
</div>
