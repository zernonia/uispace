<script lang="ts">
  // Generated from registry/topography/topography.spec.mjs: edit the spec, then run `pnpm generate`.
  // An animated contour map with heavier index lines; the pointer raises a hill, holding raises it higher.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTopography } from '@uispace/scenes/topography'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createTopography({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'topography', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="topography" data-us="" bind:this={root} class={className}>
  <canvas data-slot="topography-canvas" aria-hidden="true"></canvas>
  <div data-slot="topography-content">{@render children?.()}</div>
</div>
