<script lang="ts">
  // Generated from registry/pro/breathing-sphere/breathing-sphere.spec.mjs: edit the spec, then run `pnpm generate`.
  // A sphere of dots that slowly breathes; dots rise toward the pointer, holding makes it hold its breath.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBreathingSphere } from '@uispace/pro/breathing-sphere'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createBreathingSphere({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'breathing-sphere', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="breathing-sphere" data-us="" bind:this={root} class={className}>
  <canvas data-slot="breathing-sphere-canvas" aria-hidden="true"></canvas>
  <div data-slot="breathing-sphere-content">{@render children?.()}</div>
</div>
