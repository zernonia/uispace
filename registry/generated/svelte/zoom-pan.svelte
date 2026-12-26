<script lang="ts">
  // Generated from registry/zoom-pan/zoom-pan.spec.mjs: edit the spec, then run `pnpm generate`.
  // Pan and zoom anything, after react-zoom-pan-pinch: wheel, pinch and double-click to zoom, drag and fling to pan with a rubber-band edge, and a small zoom bar.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createZoomPan } from '@uispace/core/zoom-pan'

  let { minScale, maxScale, initialScale, step, controls, free, ontransform, children, class: className }: {
    minScale?: number
    maxScale?: number
    initialScale?: number
    step?: number
    controls?: boolean
    free?: boolean
    ontransform?: (event: { x: number; y: number; scale: number }) => void
    children?: Snippet
    class?: string
  } = $props()

  const controller = createZoomPan({
    minScale: untrack(() => minScale),
    maxScale: untrack(() => maxScale),
    initialScale: untrack(() => initialScale),
    step: untrack(() => step),
    controls: untrack(() => controls),
    free: untrack(() => free),
    onTransform: (event) => ontransform?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setMinScale(minScale))
  $effect(() => controller.setMaxScale(maxScale))
  $effect(() => controller.setInitialScale(initialScale))
  $effect(() => controller.setStep(step))
  $effect(() => controller.setControls(controls))
  $effect(() => controller.setFree(free))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'zoom-pan', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','reset':'Go back to the starting scale, centred.','zoomTo':'Zoom to a scale, like 2 for twice the size.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div data-slot="zoom-pan" tabindex="0" role="group" aria-roledescription="zoomable view" aria-label="Drag to pan, wheel or pinch to zoom" data-us="" bind:this={root} data-dragging={view.dragging ? '' : undefined} class={className}>
  <div data-slot="zoom-pan-content" style:--x={view.x} style:--y={view.y} style:--scale={view.scale}>{@render children?.()}</div>
  {#if view.controls}
    <div data-slot="zoom-pan-controls" role="toolbar" aria-label="Zoom">
      <button type="button" data-slot="zoom-pan-button" aria-label="Zoom out" title="Zoom out" disabled={!view.canZoomOut} onclick={() => controller.zoomOut()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
      </button>
      <output data-slot="zoom-pan-percent" aria-live="polite">{view.percent}</output>
      <button type="button" data-slot="zoom-pan-button" aria-label="Zoom in" title="Zoom in" disabled={!view.canZoomIn} onclick={() => controller.zoomIn()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
      </button>
      <button type="button" data-slot="zoom-pan-button" aria-label="Reset" title="Reset" disabled={!view.zoomed} onclick={() => controller.reset()}>
        <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
          <path d="M21 3v5h-5"></path>
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
          <path d="M3 21v-5h5"></path>
        </svg>
      </button>
    </div>
  {/if}
</div>
