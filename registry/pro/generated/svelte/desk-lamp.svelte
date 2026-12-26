<script lang="ts">
  // Generated from registry/pro/desk-lamp/desk-lamp.spec.mjs: edit the spec, then run `pnpm generate`.
  // An articulated desk lamp that turns its head to watch the pointer, casting a warm pool of light on the desk; a click switches it off and on.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDeskLamp } from '@uispace/pro/desk-lamp'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createDeskLamp({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'desk-lamp', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="desk-lamp" data-us="" bind:this={root} class={className}>
  <canvas data-slot="desk-lamp-canvas" aria-hidden="true"></canvas>
  <div data-slot="desk-lamp-content">{@render children?.()}</div>
</div>
