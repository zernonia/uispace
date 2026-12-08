<script lang="ts">
  // Generated from registry/pro/flow-lines/flow-lines.spec.mjs: edit the spec, then run `pnpm generate`.
  // Fine streaks combed along a slowly turning current; the pointer stirs a vortex into the flow.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createFlowLines } from '@uiverse/pro/flow-lines'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createFlowLines({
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

<div data-slot="flow-lines" bind:this={root}>
  <canvas data-slot="flow-lines-canvas" aria-hidden="true"></canvas>
  <div data-slot="flow-lines-content">{@render children?.()}</div>
</div>
