<script lang="ts">
  // Generated from registry/pro/warp-tunnel/warp-tunnel.spec.mjs: edit the spec, then run `pnpm generate`.
  // A ribbed tunnel of light rushing toward the viewer; the pointer bends it, holding goes to warp.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createWarpTunnel } from '@uispace/pro/warp-tunnel'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createWarpTunnel({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'warp-tunnel', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="warp-tunnel" data-us="" bind:this={root} class={className}>
  <canvas data-slot="warp-tunnel-canvas" aria-hidden="true"></canvas>
  <div data-slot="warp-tunnel-content">{@render children?.()}</div>
</div>
