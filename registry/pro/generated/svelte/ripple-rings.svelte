<script lang="ts">
  // Generated from registry/pro/ripple-rings/ripple-rings.spec.mjs: edit the spec, then run `pnpm generate`.
  // A dark pool where every click drops a stone; rings spread, cross and catch the light.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createRippleRings } from '@uiverse/pro/ripple-rings'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createRippleRings({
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

<div data-slot="ripple-rings" bind:this={root}>
  <canvas data-slot="ripple-rings-canvas" aria-hidden="true"></canvas>
  <div data-slot="ripple-rings-content">{@render children?.()}</div>
</div>
