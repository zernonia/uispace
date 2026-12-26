// Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createPhotoGrid, type LightboxItem } from '@uispace/core/blocks/photo-grid'
import { ImageZoom } from './image-zoom'
import { Lightbox } from './lightbox'

export interface PhotoGridProps {
  heading?: string
  subheading?: string
  cover: string
  coverAlt?: string
  photos: LightboxItem[]
  story?: string
  onOpen?: (event: { id: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PhotoGrid(props: PhotoGridProps) {
  const controller = createPhotoGrid({
    heading: props.heading,
    subheading: props.subheading,
    cover: props.cover,
    coverAlt: props.coverAlt,
    photos: props.photos,
    story: props.story,
    onOpen: (event) => props.onOpen?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.cover, (value) => controller.setCover(value))
  createEffect(() => props.coverAlt, (value) => controller.setCoverAlt(value))
  createEffect(() => props.photos, (value) => controller.setPhotos(value))
  createEffect(() => props.story, (value) => controller.setStory(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'photo-grid', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="photo-grid" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="photo-grid-grid">
        <figure data-slot="photo-grid-cover">
          <ImageZoom src={state().cover} alt={state().coverAlt} />
          <figcaption>{state().story}</figcaption>
        </figure>
        <div data-slot="photo-grid-rest">
          <Lightbox items={state().photos} onOpenChange={($event) => controller.open($event.item, $event.open)} />
          <p data-slot="block-note" aria-live="polite">{state().viewing}</p>
        </div>
      </div>
    </section>
  )
}
