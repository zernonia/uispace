<script lang="ts">
  // Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
  // An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createJuliaFractal } from '@uiverse/pro/julia-fractal'

  let { colors, speed, children }: {
    colors?: string[]
    speed?: number
    children?: Snippet
  } = $props()

  const controller = createJuliaFractal({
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

<div data-slot="julia-fractal" bind:this={root}>
  <canvas data-slot="julia-fractal-canvas" aria-hidden="true"></canvas>
  <div data-slot="julia-fractal-content">{@render children?.()}</div>
</div>
