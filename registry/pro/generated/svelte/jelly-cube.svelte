<script lang="ts">
  // Generated from registry/pro/jelly-cube/jelly-cube.spec.mjs: edit the spec, then run `pnpm generate`.
  // A translucent gummy cube that dents where pressed and jiggles back into shape when let go.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createJellyCube } from '@uispace/pro/jelly-cube'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createJellyCube({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'jelly-cube', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="jelly-cube" data-us="" bind:this={root} class={className}>
  <canvas data-slot="jelly-cube-canvas" aria-hidden="true"></canvas>
  <div data-slot="jelly-cube-content">{@render children?.()}</div>
</div>
