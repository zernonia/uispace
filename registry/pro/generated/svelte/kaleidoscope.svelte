<script lang="ts">
  // Generated from registry/pro/kaleidoscope/kaleidoscope.spec.mjs: edit the spec, then run `pnpm generate`.
  // A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createKaleidoscope } from '@uiverse/pro/kaleidoscope'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createKaleidoscope({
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

<div data-slot="kaleidoscope" bind:this={root}>
  <canvas data-slot="kaleidoscope-canvas" aria-hidden="true"></canvas>
  <div data-slot="kaleidoscope-content">{@render children?.()}</div>
</div>
