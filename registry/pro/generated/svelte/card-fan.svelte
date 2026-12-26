<script lang="ts">
  // Generated from registry/pro/card-fan/card-fan.spec.mjs: edit the spec, then run `pnpm generate`.
  // A hand of glossy cards fanned out in 3D; the card under the pointer rises toward you and a click riffles them into a new order.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCardFan } from '@uispace/pro/card-fan'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createCardFan({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'card-fan', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="card-fan" data-us="" bind:this={root} class={className}>
  <canvas data-slot="card-fan-canvas" aria-hidden="true"></canvas>
  <div data-slot="card-fan-content">{@render children?.()}</div>
</div>
