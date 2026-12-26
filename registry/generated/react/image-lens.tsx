'use client'
// Generated from registry/image-lens/image-lens.spec.mjs: edit the spec, then run `pnpm generate`.
// A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createImageLens } from '@uispace/core/image-lens'

export interface ImageLensProps {
  src: string
  alt: string
  large?: string
  zoom?: number
  size?: number
  onZoomChange?: (event: { zoom: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ImageLens(props: ImageLensProps) {
  const [controller] = useState(() => createImageLens({ src: props.src, alt: props.alt, large: props.large, zoom: props.zoom, size: props.size }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onZoomChange: props.onZoomChange })
  })
  useEffect(() => controller.setSrc(props.src), [controller, props.src])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => controller.setLarge(props.large), [controller, props.large])
  useEffect(() => controller.setZoom(props.zoom), [controller, props.zoom])
  useEffect(() => controller.setSize(props.size), [controller, props.size])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'image-lens', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="image-lens" tabIndex={0} role="group" data-us="" ref={root} aria-label={state.hint} data-on={state.on ? '' : undefined} className={props.className}>
      <img data-slot="image-lens-picture" draggable="false" decoding="async" src={state.src} alt={state.alt} />
      <span data-slot="image-lens-clip" aria-hidden="true">
        <span data-slot="image-lens-glass">
          <img alt="" draggable="false" decoding="async" src={state.large} />
        </span>
      </span>
      <output data-slot="image-lens-zoom" aria-hidden="true">{state.zoom}×</output>
    </div>
  )
}
