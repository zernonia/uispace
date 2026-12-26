'use client'
// Generated from registry/gallery-coverflow/gallery-coverflow.spec.mjs: edit the spec, then run `pnpm generate`.
// A gallery: covers to flick through, with the one in front described below.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createGalleryCoverflow, type GalleryItem } from '@uispace/core/blocks/gallery-coverflow'
import { Coverflow } from './coverflow'

export interface GalleryCoverflowProps {
  heading?: string
  subheading?: string
  items: GalleryItem[]
  onChange?: (event: { id: string; index: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function GalleryCoverflow(props: GalleryCoverflowProps) {
  const [controller] = useState(() => createGalleryCoverflow({ heading: props.heading, subheading: props.subheading, items: props.items }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setItems(props.items), [controller, props.items])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'gallery-coverflow', controller: controller, agent: {'actions':{'at':'Bring a cover to the front by its index.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="gallery-coverflow" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <Coverflow items={state.items} onChange={($event) => controller.at($event.index)} />
      <div data-slot="gallery-coverflow-caption" aria-live="polite">
        <small>{state.counter}{' · '}{state.meta}</small>
        <h3>{state.title}</h3>
        <p>{state.text}</p>
      </div>
    </section>
  )
}
