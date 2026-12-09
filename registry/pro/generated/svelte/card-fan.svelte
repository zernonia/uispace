<script lang="ts">
  // Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCardFan } from '@uiverse/pro/card-fan'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createCardFan({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="card-fan" bind:this={root}>
  <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
  <div data-slot="card-fan-content">{@render children?.()}</div>
</div>
