<script lang="ts">
  // Generated from registry/pro/crystal/crystal.spec.mjs: edit the spec, then run `pnpm generate`.
  // A faceted gem splitting light into the theme colours inside a cage of glowing edges.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCrystal } from '@uiverse/pro/crystal'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createCrystal({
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

<div data-slot="crystal" bind:this={root}>
  <canvas data-slot="crystal-canvas" aria-hidden="true"></canvas>
  <div data-slot="crystal-content">{@render children?.()}</div>
</div>
