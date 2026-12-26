'use client'
// Generated from registry/ratio-slider/ratio-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createRatioSlider } from '@uispace/core/ratio-slider'

export interface RatioSliderProps {
  value?: number
  leftLabel?: string
  rightLabel?: string
  step?: number
  disabled?: boolean
  sound?: boolean
  onChange?: (event: { value: number; left: number; right: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function RatioSlider(props: RatioSliderProps) {
  const [controller] = useState(() => createRatioSlider({ value: props.value, leftLabel: props.leftLabel, rightLabel: props.rightLabel, step: props.step, disabled: props.disabled, sound: props.sound }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLeftLabel(props.leftLabel), [controller, props.leftLabel])
  useEffect(() => controller.setRightLabel(props.rightLabel), [controller, props.rightLabel])
  useEffect(() => controller.setStep(props.step), [controller, props.step])
  useEffect(() => controller.setDisabled(props.disabled), [controller, props.disabled])
  useEffect(() => controller.setSound(props.sound), [controller, props.sound])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ratio-slider', controller: controller, agent: {'actions':{'to':'Set the ratio, 0 to 100.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="ratio-slider" data-us="" ref={root} data-disabled={state.disabled ? '' : undefined} data-compact-left={state.compactLeft ? '' : undefined} data-compact-right={state.compactRight ? '' : undefined} className={props.className}>
      <div data-slot="ratio-slider-bar">
        <div data-slot="ratio-slider-left">
          <span data-slot="ratio-slider-label"><b>{state.leftLabel}</b><small>{state.value}%</small></span>
        </div>
        <span data-slot="ratio-slider-handle" role="slider" aria-valuemin={0} aria-valuemax={100} tabIndex={state.disabled ? -1 : 0} aria-disabled={state.disabled ? 'true' : undefined} aria-label={state.label} aria-valuenow={state.value} aria-valuetext={state.valueText}></span>
        <div data-slot="ratio-slider-right">
          <span data-slot="ratio-slider-label"><b>{state.rightLabel}</b><small>{state.right}%</small></span>
        </div>
      </div>
    </div>
  )
}
