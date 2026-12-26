<script lang="ts">
  // Generated from registry/dot-field/dot-field.spec.mjs: edit the spec, then run `pnpm generate`.
  // A WebGL grid of dots that swells around the pointer; a click sends a ripple rolling across it.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createDotField } from '@uispace/scenes/dot-field'

  let { color, children, class: className }: {
    color?: string
    children?: Snippet
    class?: string
  } = $props()

  const controller = createDotField({
    color: untrack(() => color),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setColor(color))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'dot-field', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="dot-field" data-us="" bind:this={root} class={className}>
  <canvas data-slot="dot-field-canvas" aria-hidden="true"></canvas>
  <div data-slot="dot-field-content">{@render children?.()}</div>
</div>
