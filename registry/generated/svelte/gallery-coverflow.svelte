<script lang="ts">
  // Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
  // A gallery: covers to flick through, with the one in front described below.
  import { onMount, untrack } from 'svelte'
  import { createGalleryCoverflow, type GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
  import Coverflow from './coverflow.svelte'

  let { heading, subheading, items, onchange, class: className }: {
    heading?: string
    subheading?: string
    items: GalleryItem[]
    onchange?: (event: { id: string; index: number }) => void
    class?: string
  } = $props()

  const controller = createGalleryCoverflow({
    heading: untrack(() => heading),
    subheading: untrack(() => subheading),
    items: untrack(() => items),
    onChange: (event) => onchange?.(event),
  })
  let view = $state.raw(controller.getState())
  const unsubscribe = controller.subscribe(() => (view = controller.getState()))
  let root: HTMLElement

  $effect(() => controller.setHeading(heading))
  $effect(() => controller.setSubheading(subheading))
  $effect(() => controller.setItems(items))
  onMount(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gallery-coverflow', controller: controller, agent: {'actions':{'at':'Bring a cover to the front by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })
</script>

<section data-slot="gallery-coverflow" data-block="" data-us="" bind:this={root} data-visible={view.visible ? '' : undefined} class={className}>
  {#if view.heading}
    <header data-slot="block-head"><h2>{view.heading}</h2><p>{view.subheading}</p></header>
  {/if}
  <Coverflow items={view.items} onchange={($event) => controller.at($event.index)} />
  <div data-slot="gallery-coverflow-caption" aria-live="polite">
    <small>{view.counter} · {view.meta}</small>
    <h3>{view.title}</h3>
    <p>{view.text}</p>
  </div>
</section>
