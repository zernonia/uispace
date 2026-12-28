// Generated from registry/image-zoom/image-zoom.spec.mjs: edit the spec, then run `pnpm generate`.
// Hover an image and a lens magnifies what is under the pointer; scroll to change the zoom, click to put it away. Hold on touch.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createImageZoom } from '@uispace/core/image-zoom'

export interface ImageZoomProps {
  src: string
  alt?: string
  zoom?: number

  /** Added to the root element's classes. */
  class?: string
}

export function ImageZoom(props: ImageZoomProps) {
  const controller = createImageZoom({
    src: props.src,
    alt: props.alt,
    zoom: props.zoom,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.src, (value) => controller.setSrc(value))
  createEffect(() => props.alt, (value) => controller.setAlt(value))
  createEffect(() => props.zoom, (value) => controller.setZoom(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'image-zoom', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="image-zoom" data-us="" ref={root} data-active={state().active ? '' : undefined} class={props.class}>
      <img data-slot="image-zoom-image" draggable="false" src={state().src} alt={state().alt} />
      <Show when={state().active}>
        <div data-slot="image-zoom-lens" aria-hidden="true"><span data-slot="image-zoom-level">{state().zoom}×</span></div>
      </Show>
    </div>
  )
}
