'use client'
// Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
// Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createImageZoom } from '@uispace/core/image-zoom'

export interface ImageZoomProps {
  src: string
  alt?: string
  zoom?: number

  /** Added to the root element's classes. */
  className?: string
}

export function ImageZoom(props: ImageZoomProps) {
  const [controller] = useState(() => createImageZoom({ src: props.src, alt: props.alt, zoom: props.zoom }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => controller.setZoom(props.zoom), [controller, props.zoom])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'image-zoom', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="image-zoom" data-us="" ref={root} data-active={state.active ? '' : undefined} className={props.className}>
      <img data-slot="image-zoom-image" draggable="false" src={state.src} alt={state.alt} />
      {state.active ? (
        <div data-slot="image-zoom-lens" aria-hidden="true"><span data-slot="image-zoom-level">{state.zoom}×</span></div>
      ) : null}
    </div>
  )
}
