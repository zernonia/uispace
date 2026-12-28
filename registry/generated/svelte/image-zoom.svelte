<script lang="ts">
  // Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
  // Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.
  import { onMount, untrack } from 'svelte'
  import { createImageZoom } from '@uispace/core/image-zoom'

  let { src, alt, zoom, class: className }: {
    src: string
    alt?: string
    zoom?: number
    class?: string
  } = $props()

  const controller = createImageZoom({
    src: untrack(() => src),
    alt: untrack(() => alt),
    zoom: untrack(() => zoom),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setZoom(zoom))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-zoom', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<div data-slot="image-zoom" data-us="" bind:this={root} data-active={view.active ? '' : undefined} class={className}>
  <img data-slot="image-zoom-image" draggable="false" src={view.src} alt={view.alt} />
  {#if view.active}
    <div data-slot="image-zoom-lens" aria-hidden="true"><span data-slot="image-zoom-level">{view.zoom}×</span></div>
  {/if}
</div>
