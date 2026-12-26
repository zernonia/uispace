'use client'
// Generated from registry/photo-grid/photo-grid.spec.mjs: edit the spec, then run `pnpm generate`.
// A photo story: a cover to zoom into and the rest as a grid that opens in a lightbox.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function PhotoGrid(props: PhotoGridProps) {
  const [controller] = useState(() => createPhotoGrid({ heading: props.heading, subheading: props.subheading, cover: props.cover, coverAlt: props.coverAlt, photos: props.photos, story: props.story }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onOpen: props.onOpen })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setCover(props.cover), [controller, props.cover])
  useEffect(() => controller.setCoverAlt(props.coverAlt), [controller, props.coverAlt])
  useEffect(() => controller.setPhotos(props.photos), [controller, props.photos])
  useEffect(() => controller.setStory(props.story), [controller, props.story])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'photo-grid', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="photo-grid" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="photo-grid-grid">
        <figure data-slot="photo-grid-cover">
          <ImageZoom src={state.cover} alt={state.coverAlt} />
          <figcaption>{state.story}</figcaption>
        </figure>
        <div data-slot="photo-grid-rest">
          <Lightbox items={state.photos} onOpenChange={($event) => controller.open($event.item, $event.open)} />
          <p data-slot="block-note" aria-live="polite">{state.viewing}</p>
        </div>
      </div>
    </section>
  )
}
