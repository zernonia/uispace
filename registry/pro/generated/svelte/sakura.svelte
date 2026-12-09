<script lang="ts">
  // Generated from registry/pro/sakura/sakura.spec.mjs: edit the spec, then run `pnpm generate`.
  // Cherry blossom petals tumbling down through soft light; the pointer’s breeze blows them aside and a click sends a gust.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSakura } from '@uiverse/pro/sakura'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createSakura({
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

<div data-slot="sakura" bind:this={root}>
  <canvas data-slot="sakura-canvas" aria-hidden="true"></canvas>
  <div data-slot="sakura-content">{@render children?.()}</div>
</div>
