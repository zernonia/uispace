'use client'
// Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createAngleSlider } from '@uispace/core/angle-slider'

export interface AngleSliderProps {
  value?: number
  step?: number
  onValueChange?: (event: { value: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AngleSlider(props: AngleSliderProps) {
  const [controller] = useState(() => createAngleSlider({ value: props.value, step: props.step }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setStep(props.step), [controller, props.step])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'angle-slider', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="angle-slider" data-us="" ref={root} data-dragging={state.dragging ? '' : undefined} className={props.className} style={{ '--angle': state.value + 'deg' } as CSSProperties}>
      <div data-slot="angle-slider-dial">
        <span data-slot="angle-slider-arc" aria-hidden="true"></span>
        <span data-slot="angle-slider-hand">
          <span role="slider" tabIndex={0} data-slot="angle-slider-thumb" aria-label="Angle" aria-valuemin={0} aria-valuemax={359} aria-valuenow={state.value} aria-valuetext={state.value + ' degrees'}></span>
        </span>
        <span data-slot="angle-slider-value">{state.value}°</span>
      </div>
    </div>
  )
}
