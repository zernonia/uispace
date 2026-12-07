<script lang="ts">
  // Generated from registry/pro/aurora/aurora.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL background of slow, folded colour curtains that lean toward the pointer. Content sits on top.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createAurora } from '@uiverse/pro/aurora'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createAurora({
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

<div data-slot="aurora" bind:this={root}>
  <canvas data-slot="aurora-canvas" aria-hidden="true"></canvas>
  <div data-slot="aurora-content">{@render children?.()}</div>
</div>
