<script lang="ts">
  // Generated from registry/pro/shatter-sphere/shatter-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
  // A faceted sphere that cracks into turning shards on a click and pulls itself back together; shards lift toward the pointer.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createShatterSphere } from '@uispace/pro/shatter-sphere'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createShatterSphere({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'shatter-sphere', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="shatter-sphere" data-us="" bind:this={root} class={className}>
  <canvas data-slot="shatter-sphere-canvas" aria-hidden="true"></canvas>
  <div data-slot="shatter-sphere-content">{@render children?.()}</div>
</div>
