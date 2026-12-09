<script lang="ts">
  // Generated from registry/pro/sand-dunes/sand-dunes.spec.mjs: edit the spec, then run `pnpm generate`.
  // Rolling dunes at golden hour with sand streaming off the crests as the camera glides over them; the pointer steers and holding lifts the wind.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createSandDunes } from '@uiverse/pro/sand-dunes'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createSandDunes({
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

<div data-slot="sand-dunes" bind:this={root}>
  <canvas data-slot="sand-dunes-canvas" aria-hidden="true"></canvas>
  <div data-slot="sand-dunes-content">{@render children?.()}</div>
</div>
