<script lang="ts">
  // Generated from registry/pro/liquid-chrome/liquid-chrome.spec.mjs: edit the spec, then run `pnpm generate`.
  // A molten chrome surface reflecting the theme colours; the pointer dents it, holding ripples it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLiquidChrome } from '@uispace/pro/liquid-chrome'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLiquidChrome({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'liquid-chrome', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="liquid-chrome" data-us="" bind:this={root} class={className}>
  <canvas data-slot="liquid-chrome-canvas" aria-hidden="true"></canvas>
  <div data-slot="liquid-chrome-content">{@render children?.()}</div>
</div>
