<script lang="ts">
  // Generated from registry/pro/iridescent-knot/iridescent-knot.spec.mjs: edit the spec, then run `pnpm generate`.
  // A torus knot in thin-film colours, like oil on chrome; the pointer tilts it and holding winds it up.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createIridescentKnot } from '@uispace/pro/iridescent-knot'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createIridescentKnot({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'iridescent-knot', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="iridescent-knot" data-us="" bind:this={root} class={className}>
  <canvas data-slot="iridescent-knot-canvas" aria-hidden="true"></canvas>
  <div data-slot="iridescent-knot-content">{@render children?.()}</div>
</div>
