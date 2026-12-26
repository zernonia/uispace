'use client'
// Generated from registry/zoom-pan/zoom-pan.spec.mjs: edit the spec, then run `pnpm generate`.
// Pan and zoom anything, after react-zoom-pan-pinch: wheel, pinch and double-click to zoom, drag and fling to pan with a rubber-band edge, and a small zoom bar.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createZoomPan } from '@uispace/core/zoom-pan'

export interface ZoomPanProps {
  minScale?: number
  maxScale?: number
  initialScale?: number
  step?: number
  controls?: boolean
  free?: boolean
  onTransform?: (event: { x: number; y: number; scale: number }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function ZoomPan(props: ZoomPanProps) {
  const [controller] = useState(() => createZoomPan({ minScale: props.minScale, maxScale: props.maxScale, initialScale: props.initialScale, step: props.step, controls: props.controls, free: props.free }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onTransform: props.onTransform })
  })
  useEffect(() => controller.setMinScale(props.minScale), [controller, props.minScale])
  useEffect(() => controller.setMaxScale(props.maxScale), [controller, props.maxScale])
  useEffect(() => controller.setInitialScale(props.initialScale), [controller, props.initialScale])
  useEffect(() => controller.setStep(props.step), [controller, props.step])
  useEffect(() => controller.setControls(props.controls), [controller, props.controls])
  useEffect(() => controller.setFree(props.free), [controller, props.free])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'zoom-pan', controller: controller, agent: {'actions':{'zoomIn':'Zoom in.','zoomOut':'Zoom out.','reset':'Go back to the starting scale, centred.','zoomTo':'Zoom to a scale, like 2 for twice the size.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="zoom-pan" tabIndex={0} role="group" aria-roledescription="zoomable view" aria-label="Drag to pan, wheel or pinch to zoom" data-us="" ref={root} data-dragging={state.dragging ? '' : undefined} className={props.className}>
      <div data-slot="zoom-pan-content" style={{ '--x': state.x, '--y': state.y, '--scale': state.scale } as CSSProperties}>{props.children}</div>
      {state.controls ? (
        <div data-slot="zoom-pan-controls" role="toolbar" aria-label="Zoom">
          <button type="button" data-slot="zoom-pan-button" aria-label="Zoom out" title="Zoom out" disabled={!state.canZoomOut} onClick={() => controller.zoomOut()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M5 12h14"></path></svg>
          </button>
          <output data-slot="zoom-pan-percent" aria-live="polite">{state.percent}</output>
          <button type="button" data-slot="zoom-pan-button" aria-label="Zoom in" title="Zoom in" disabled={!state.canZoomIn} onClick={() => controller.zoomIn()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon=""><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
          </button>
          <button type="button" data-slot="zoom-pan-button" aria-label="Reset" title="Reset" disabled={!state.zoomed} onClick={() => controller.reset()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" data-icon="">
              <path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path>
              <path d="M21 3v5h-5"></path>
              <path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path>
              <path d="M3 21v-5h5"></path>
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  )
}
