<script lang="ts">
  // Generated from registry/pro/keycaps/keycaps.spec.mjs: edit the spec, then run `pnpm generate`.
  // A slice of a mechanical keyboard whose keys sink under the pointer and spring back with glowing legends; a click ripples keypresses across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createKeycaps } from '@uispace/pro/keycaps'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createKeycaps({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'keycaps', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="keycaps" data-us="" bind:this={root} class={className}>
  <canvas data-slot="keycaps-canvas" aria-hidden="true"></canvas>
  <div data-slot="keycaps-content">{@render children?.()}</div>
</div>
