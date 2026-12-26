// Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// A gallery: covers to flick through, with the one in front described below.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createGalleryCoverflow, type GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
import { Coverflow } from './coverflow'

export interface GalleryCoverflowProps {
  heading?: string
  subheading?: string
  items: GalleryItem[]
  onChange?: (event: { id: string; index: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function GalleryCoverflow(props: GalleryCoverflowProps) {
  const controller = createGalleryCoverflow({
    heading: props.heading,
    subheading: props.subheading,
    items: props.items,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.items, (value) => controller.setItems(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'gallery-coverflow', controller: controller, agent: {'actions':{'at':'Bring a cover to the front by its index.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="gallery-coverflow" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <Coverflow items={state().items} onChange={($event) => controller.at($event.index)} />
      <div data-slot="gallery-coverflow-caption" aria-live="polite">
        <small>{state().counter}{' · '}{state().meta}</small>
        <h3>{state().title}</h3>
        <p>{state().text}</p>
      </div>
    </section>
  )
}
