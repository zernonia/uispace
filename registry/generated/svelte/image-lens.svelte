<script lang="ts">
  // Generated from registry/image-lens/image-lens.spec.mjs: edit the spec, then run `pnpm generate`.
  // A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.
  import { onMount, untrack } from 'svelte'
  import { createImageLens } from '@uispace/core/image-lens'

  let { src, alt, large, zoom, size, onzoomchange, class: className }: {
    src: string
    alt: string
    large?: string
    zoom?: number
    size?: number
    onzoomchange?: (event: { zoom: number }) => void
    class?: string
  } = $props()

  const controller = createImageLens({
    src: untrack(() => src),
    alt: untrack(() => alt),
    large: untrack(() => large),
    zoom: untrack(() => zoom),
    size: untrack(() => size),
    onZoomChange: (event) => onzoomchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setSrc(src))
  $effect(() => controller.setAlt(alt))
  $effect(() => controller.setLarge(large))
  $effect(() => controller.setZoom(zoom))
  $effect(() => controller.setSize(size))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-lens', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div data-slot="image-lens" tabindex="0" role="group" data-us="" bind:this={root} aria-label={view.hint} data-on={view.on ? '' : undefined} class={className}>
  <img data-slot="image-lens-picture" draggable="false" decoding="async" src={view.src} alt={view.alt} />
  <span data-slot="image-lens-clip" aria-hidden="true">
    <span data-slot="image-lens-glass">
      <img alt="" draggable="false" decoding="async" src={view.large} />
    </span>
  </span>
  <output data-slot="image-lens-zoom" aria-hidden="true">{view.zoom}×</output>
</div>
