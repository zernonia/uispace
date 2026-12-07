<script lang="ts">
  // Generated from registry/pro/plasma/plasma.spec.mjs: edit the spec, then run `pnpm generate`.
  // Interfering sine fields in the theme colours; the pointer adds its own wave source.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createPlasma } from '@uiverse/pro/plasma'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createPlasma({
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

<div data-slot="plasma" bind:this={root}>
  <canvas data-slot="plasma-canvas" aria-hidden="true"></canvas>
  <div data-slot="plasma-content">{@render children?.()}</div>
</div>
