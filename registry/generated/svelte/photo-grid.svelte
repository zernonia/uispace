<script lang="ts">
  // Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
  // A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.
  import { onMount, untrack } from 'svelte'
  import { createPhotoGrid, type LightboxItem } from '@uispace/core/blocks/photo-grid'
  import ImageZoom from './image-zoom.svelte'
  import Lightbox from './lightbox.svelte'

  let { heading, subheading, cover, coverAlt, photos, story, onopen, class: className }: {
    heading?: string
    subheading?: string
    cover: string
    coverAlt?: string
    photos: LightboxItem[]
    story?: string
    onopen?: (event: { id: string }) => void
    class?: string
  } = $props()

  const controller = createPhotoGrid({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    cover: untrack(() => cover),
    coverAlt: untrack(() => coverAlt),
    photos: untrack(() => photos),
    story: untrack(() => story),
    onOpen: (event) => onopen?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setCover(cover))
  $effect(() => controller.setCoverAlt(coverAlt))
  $effect(() => controller.setPhotos(photos))
  $effect(() => controller.setStory(story))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-grid', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="photo-grid" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <div data-slot="photo-grid-grid">
    <figure data-slot="photo-grid-cover">
      <ImageZoom src={view.cover} alt={view.coverAlt} />
      <figcaption>{view.story}</figcaption>
    </figure>
    <div data-slot="photo-grid-rest">
      <Lightbox items={view.photos} onopenchange={($event) => controller.open($event.item, $event.open)} />
      <p data-slot="block-note" aria-live="polite">{view.viewing}</p>
    </div>
  </div>
</section>
