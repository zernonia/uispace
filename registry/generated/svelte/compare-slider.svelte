<script lang="ts">
  // Generated from registry/compare-slider/compare-slider.spec.mjs: edit the spec, then run `pnpm generate`.
  // Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createCompareSlider } from '@uispace/core/compare-slider'

  let { position, onchange, before, after, class: className }: {
    position?: number
    onchange?: (event: { position: number }) => void
    before?: Snippet
    after?: Snippet
    class?: string
  } = $props()

  const controller = createCompareSlider({
    position: untrack(() => position),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setPosition(position))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'compare-slider', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="compare-slider" tabindex="0" role="slider" aria-label="Before and after" aria-valuemin="0" aria-valuemax="100" data-us="" bind:this={root} aria-valuenow={view.rounded} aria-valuetext={view.label} class={className}>
  <div data-slot="compare-slider-after">{@render after?.()}</div>
  <div data-slot="compare-slider-before">{@render before?.()}</div>
  <span data-slot="compare-slider-handle" aria-hidden="true"></span>
</div>
