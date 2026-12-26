<script lang="ts">
  // Generated from registry/pro/kaleidoscope/kaleidoscope.spec.mjs: edit the spec, then run `pnpm generate`.
  // A pattern folded into mirrored wedges, always turning; the pointer zooms and turns, holding adds wedges.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createKaleidoscope } from '@uispace/pro/kaleidoscope'

  let { colors, speed, children, class: className }: {
    colors?: string[]
    speed?: number
    children?: Snippet
    class?: string
  } = $props()

  const controller = createKaleidoscope({
    colors: untrack(() => colors),
    speed: untrack(() => speed),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColors(colors))
  $effect(() => controller.setSpeed(speed))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'kaleidoscope', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="kaleidoscope" data-us="" bind:this={root} class={className}>
  <canvas data-slot="kaleidoscope-canvas" aria-hidden="true"></canvas>
  <div data-slot="kaleidoscope-content">{@render children?.()}</div>
</div>
