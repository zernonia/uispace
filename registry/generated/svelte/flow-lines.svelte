<script lang="ts">
  // Generated from registry/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
  // Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFlowLines } from '@uispace/scenes/flow-lines'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createFlowLines({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'flow-lines', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="flow-lines" data-us="" bind:this={root} class={className}>
  <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
  <div data-slot="flow-lines-content">{@render children?.()}</div>
</div>
