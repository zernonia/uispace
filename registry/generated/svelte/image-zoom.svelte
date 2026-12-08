<script lang="ts">
  // Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
  // Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom. Hold on touch.
  import { onMount, untrack, type Snippet } from 'svelte'
  import { createImageZoom } from '@uiverse/core/image-zoom'

  let { src, alt, zoom }: {
    src: string
    alt?: string
    zoom?: number
  } = $props()

  const controller = createImageZoom({
    src: untrack(() => src),
    alt: untrack(() => alt),
    zoom: untrack(() => zoom),
  })
  let state = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (state = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setZoom(zoom))
  onMount(() => {
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="image-zoom" bind:this={root} data-active={state.active ? '' : undefined}>
  <img data-slot="image-zoom-image" draggable="false" src={state.src} alt={state.alt} />
  {#if state.active}
    <div data-slot="image-zoom-lens" aria-hidden="true"><span data-slot="image-zoom-level">{state.zoom}×</span></div>
  {/if}
</div>
