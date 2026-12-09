<script lang="ts">
  // Generated from registry/pro/lanterns/lanterns.spec.mjs: edit the spec, then run `pnpm generate`.
  // Paper sky lanterns rising through the night over a dark hill; they drift with the pointer’s breeze and a click lets more go.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createLanterns } from '@uiverse/pro/lanterns'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createLanterns({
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

<div data-slot="lanterns" bind:this={root}>
  <canvas data-slot="lanterns-canvas" aria-hidden="true"></canvas>
  <div data-slot="lanterns-content">{@render children?.()}</div>
</div>
