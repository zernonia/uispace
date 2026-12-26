<script lang="ts">
  // Generated from registry/pro/voronoi/voronoi.spec.mjs: edit the spec, then run `pnpm generate`.
  // Living cells with glowing seams; the cell under the pointer lights up, holding makes them shiver.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createVoronoi } from '@uispace/pro/voronoi'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createVoronoi({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voronoi', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="voronoi" data-us="" bind:this={root} class={className}>
  <canvas data-slot="voronoi-canvas" aria-hidden="true"></canvas>
  <div data-slot="voronoi-content">{@render children?.()}</div>
</div>
