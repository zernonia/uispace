<script lang="ts">
  // Generated from registry/pro/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDotField } from '@uiverse/pro/dot-field'

  let { color, children }: {
    color?: string
    children?: Snippet
  } = $props()

  const controller = createDotField({
    color: untrack(() => color),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="dot-field" bind:this={root}>
  <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
  <div data-slot="dot-field-content">{@render children?.()}</div>
</div>
