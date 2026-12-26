<script lang="ts">
  // Generated from registry/pro/ferrofluid/ferrofluid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glossy drop of magnetic fluid growing spikes toward the pointer; holding pulls harder.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFerrofluid } from '@uispace/pro/ferrofluid'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createFerrofluid({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ferrofluid', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="ferrofluid" data-us="" bind:this={root} class={className}>
  <canvas data-slot="ferrofluid-canvas" aria-hidden="true"></canvas>
  <div data-slot="ferrofluid-content">{@render children?.()}</div>
</div>
