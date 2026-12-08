<script lang="ts">
  // Generated from registry/pro/plasma-ball/plasma-ball.spec.mjs: edit the spec, then run `pnpm generate`.
  // A glass globe of lightning tendrils; one reaches for the pointer and holding makes them crackle.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPlasmaBall } from '@uiverse/pro/plasma-ball'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createPlasmaBall({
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

<div data-slot="plasma-ball" bind:this={root}>
  <canvas data-slot="plasma-ball-canvas" aria-hidden="true"></canvas>
  <div data-slot="plasma-ball-content">{@render children?.()}</div>
</div>
