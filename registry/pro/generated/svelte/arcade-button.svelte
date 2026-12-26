<script lang="ts">
  // Generated from registry/pro/arcade-button/arcade-button.spec.mjs: edit the spec, then run `pnpm generate`.
  // A big glossy arcade button in a metal bezel that lifts toward the pointer, sinks on a click and sends a ring of light across the floor.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createArcadeButton } from '@uispace/pro/arcade-button'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createArcadeButton({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'arcade-button', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="arcade-button" data-us="" bind:this={root} class={className}>
  <canvas data-slot="arcade-button-canvas" aria-hidden="true"></canvas>
  <div data-slot="arcade-button-content">{@render children?.()}</div>
</div>
