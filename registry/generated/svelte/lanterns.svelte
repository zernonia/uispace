<script lang="ts">
  // Generated from registry/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
  // Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLanterns } from '@uispace/scenes/lanterns'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createLanterns({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'lanterns', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="lanterns" data-us="" bind:this={root} class={className}>
  <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
  <div data-slot="lanterns-content">{@render children?.()}</div>
</div>
