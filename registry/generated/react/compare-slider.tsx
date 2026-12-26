'use client'
// Generated from registry/compare-slider/compare-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createCompareSlider } from '@uispace/core/compare-slider'

export interface CompareSliderProps {
  position?: number
  onChange?: (event: { position: number }) => void
  before?: ReactNode
  after?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function CompareSlider(props: CompareSliderProps) {
  const [controller] = useState(() => createCompareSlider({ position: props.position }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setPosition(props.position), [controller, props.position])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'compare-slider', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="compare-slider" tabIndex={0} role="slider" aria-label="Before and after" aria-valuemin={0} aria-valuemax={100} data-us="" ref={root} aria-valuenow={state.rounded} aria-valuetext={state.label} className={props.className}>
      <div data-slot="compare-slider-after">{props.after}</div>
      <div data-slot="compare-slider-before">{props.before}</div>
      <span data-slot="compare-slider-handle" aria-hidden="true"></span>
    </div>
  )
}
