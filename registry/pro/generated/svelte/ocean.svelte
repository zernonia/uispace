<script lang="ts">
  // Generated from registry/pro/ocean/ocean.spec.mjs: edit the spec, then run `pnpm generate`.
  // Open water at dusk with long swells and foam under a low sun; the pointer moves the sun, holding whips up the sea.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createOcean } from '@uispace/pro/ocean'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createOcean({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ocean', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="ocean" data-us="" bind:this={root} class={className}>
  <canvas data-slot="ocean-canvas" aria-hidden="true"></canvas>
  <div data-slot="ocean-content">{@render children?.()}</div>
</div>
