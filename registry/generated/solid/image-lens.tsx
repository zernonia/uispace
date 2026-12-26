// Generated from registry/image-lens/image-lens.spec.mjs: edit the spec, then run `pnpm generate`.
// A magnifying glass for pictures: it trails your pointer, and the mouse wheel makes it stronger. For products, maps and artwork.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createImageLens } from '@uispace/core/image-lens'

export interface ImageLensProps {
  src: string
  alt: string
  large?: string
  zoom?: number
  size?: number
  onZoomChange?: (event: { zoom: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ImageLens(props: ImageLensProps) {
  const controller = createImageLens({
    src: props.src,
    alt: props.alt,
    large: props.large,
    zoom: props.zoom,
    size: props.size,
    onZoomChange: (event) => props.onZoomChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.src, (value) => controller.setSrc(value))
  createEffect(() => props.alt, (value) => controller.setAlt(value))
  createEffect(() => props.large, (value) => controller.setLarge(value))
  createEffect(() => props.zoom, (value) => controller.setZoom(value))
  createEffect(() => props.size, (value) => controller.setSize(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-lens', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="image-lens" tabindex="0" role="group" data-us="" ref={root} aria-label={state().hint} data-on={state().on ? '' : undefined} class={props.class}>
      <img data-slot="image-lens-picture" draggable="false" decoding="async" src={state().src} alt={state().alt} />
      <span data-slot="image-lens-clip" aria-hidden="true">
        <span data-slot="image-lens-glass">
          <img alt="" draggable="false" decoding="async" src={state().large} />
        </span>
      </span>
      <output data-slot="image-lens-zoom" aria-hidden="true">{state().zoom}×</output>
    </div>
  )
}
