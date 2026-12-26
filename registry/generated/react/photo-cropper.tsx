'use client'
// Generated from registry/photo-cropper/photo-cropper.spec.mjs: edit the spec, then run `pnpm generate`.
// Crop an image after react-easy-crop: drag the image under a fixed frame, zoom with the wheel, a pinch or the slider, turn it in quarter turns, pick an aspect, and get the crop in pixels.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createPhotoCropper, type CropArea, type CropAspect } from '@uispace/core/photo-cropper'

export interface PhotoCropperProps {
  image: string
  alt?: string
  aspect?: number
  aspects?: CropAspect[]
  shape?: 'rect' | 'round'
  maxZoom?: number
  onCropChange?: (event: { pixels: CropArea; percent: CropArea; zoom: number; rotation: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PhotoCropper(props: PhotoCropperProps) {
  const [controller] = useState(() => createPhotoCropper({ image: props.image, alt: props.alt, aspect: props.aspect, aspects: props.aspects, shape: props.shape, maxZoom: props.maxZoom }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['figure']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCropChange: props.onCropChange })
  })
  useEffect(() => controller.setImage(props.image), [controller, props.image])
  useEffect(() => controller.setAlt(props.alt), [controller, props.alt])
  useEffect(() => controller.setAspect(props.aspect), [controller, props.aspect])
  useEffect(() => controller.setAspects(props.aspects), [controller, props.aspects])
  useEffect(() => controller.setShape(props.shape), [controller, props.shape])
  useEffect(() => controller.setMaxZoom(props.maxZoom), [controller, props.maxZoom])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'photo-cropper', controller: controller, agent: {'actions':{'rotate':'Turn the image a quarter turn; pass degrees in multiples of 90 for more, or -90 to turn back.','reset':'Go back to the whole image, unturned.','getCrop':'Read the crop as it is.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <figure data-slot="photo-cropper" data-us="" ref={root} data-moving={state.moving ? '' : undefined} data-round={state.round ? '' : undefined} data-ready={state.ready ? '' : undefined} className={props.className}>
      <div data-slot="photo-cropper-stage" tabIndex={0} role="group" aria-roledescription="image cropper" aria-label="Drag to move the image, arrow keys to nudge it, + and − to zoom, R to rotate" style={{ '--fw': state.frame.w, '--fh': state.frame.h } as CSSProperties}>
        <img data-slot="photo-cropper-image" decoding="async" draggable="false" src={state.image} alt={state.alt} style={{ '--w': state.media.w, '--h': state.media.h, '--x': state.media.x, '--y': state.media.y, '--zoom': state.media.zoom, '--scale': state.media.scale, '--rotate': state.media.rotate } as CSSProperties} />
        <div data-slot="photo-cropper-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        {state.size ? (
          <span data-slot="photo-cropper-size" aria-live="polite">{state.size}</span>
        ) : null}
      </div>
      <div data-slot="photo-cropper-bar">
        {state.aspects.length ? (
          <div data-slot="photo-cropper-aspects" role="radiogroup" aria-label="Aspect">
            {state.aspects.map((a) => (
              <button key={a.id} type="button" role="radio" data-slot="photo-cropper-aspect" aria-checked={a.on ? 'true' : 'false'} onClick={() => controller.setAspect(a.value)}>{a.label}</button>
            ))}
          </div>
        ) : null}
        <label data-slot="photo-cropper-zoom-field">
          <span>{'Zoom'}</span>
          <input type="range" data-slot="photo-cropper-zoom" step="0.01" aria-label="Zoom" min={state.zoomMin} max={state.zoomMax} />
          <output>{state.zoomText}</output>
        </label>
        <button type="button" data-slot="photo-cropper-button" aria-label="Rotate left" title="Rotate left" onClick={() => controller.rotate(-90)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8"></path>
            <path d="M3 3v5h5"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-cropper-button" aria-label="Rotate right" title="Rotate right" onClick={() => controller.rotate(90)}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M21 12a9 9 0 1 1-3-6.7L21 8"></path>
            <path d="M21 3v5h-5"></path>
          </svg>
        </button>
        <button type="button" data-slot="photo-cropper-button" aria-label="Reset" title="Reset" onClick={() => controller.reset()}>
          <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
            <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
            <path d="M21 3v5h-5"></path>
            <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
            <path d="M3 21v-5h5"></path>
          </svg>
        </button>
      </div>
    </figure>
  )
}
