<script lang="ts">
  // Generated from registry/pro/julia-fractal/julia-fractal.spec.mjs: edit the spec, then run `pnpm generate`.
  // An endlessly shifting Julia set; the pointer sets its constant and holding zooms in.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createJuliaFractal } from '@uispace/pro/julia-fractal'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createJuliaFractal({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'julia-fractal', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="julia-fractal" data-us="" bind:this={root} class={className}>
  <canvas data-slot="julia-fractal-canvas" aria-hidden="true"></canvas>
  <div data-slot="julia-fractal-content">{@render children?.()}</div>
</div>
