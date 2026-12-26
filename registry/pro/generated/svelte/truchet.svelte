<script lang="ts">
  // Generated from registry/pro/truchet/truchet.spec.mjs: edit the spec, then run `pnpm generate`.
  // A woven maze of arcs whose tiles keep turning to rewire the paths; tiles turn as the pointer passes.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createTruchet } from '@uispace/pro/truchet'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createTruchet({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'truchet', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="truchet" data-us="" bind:this={root} class={className}>
  <canvas data-slot="truchet-canvas" aria-hidden="true"></canvas>
  <div data-slot="truchet-content">{@render children?.()}</div>
</div>
