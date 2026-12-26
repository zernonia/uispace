<script lang="ts">
  // Generated from registry/bubbles/bubbles.spec.mjs: edit the spec, then run `pnpm generate`.
  // Soap bubbles rising and swaying, their films swirling with colour; click one to pop it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createBubbles } from '@uispace/scenes/bubbles'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createBubbles({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'bubbles', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="bubbles" data-us="" bind:this={root} class={className}>
  <canvas data-slot="bubbles-canvas" aria-hidden="true"></canvas>
  <div data-slot="bubbles-content">{@render children?.()}</div>
</div>
