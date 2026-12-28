'use client'
// Generated from registry/number-scrubber/number-scrubber.spec.mjs: edit the spec, then run `pnpm generate`.
// A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createNumberScrubber } from '@uispace/core/number-scrubber'

export interface NumberScrubberProps {
  value?: number
  min?: number
  max?: number
  step?: number
  label?: string
  unit?: string
  ruler?: boolean
  disabled?: boolean
  onValueChange?: (event: { value: number }) => void
  onCommit?: (event: { value: number }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function NumberScrubber(props: NumberScrubberProps) {
  const [controller] = useState(() => createNumberScrubber({ value: props.value, min: props.min, max: props.max, step: props.step, label: props.label, unit: props.unit, ruler: props.ruler, disabled: props.disabled }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange, onCommit: props.onCommit })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setMin(props.min), [controller, props.min])
  useEffect(() => controller.setMax(props.max), [controller, props.max])
  useEffect(() => controller.setStep(props.step), [controller, props.step])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setUnit(props.unit), [controller, props.unit])
  useEffect(() => controller.setRuler(props.ruler), [controller, props.ruler])
  useEffect(() => controller.setDisabled(props.disabled), [controller, props.disabled])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'number-scrubber', controller: controller, agent: {'actions':{'set':'Set the number.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="number-scrubber" data-us="" ref={root} data-disabled={state.disabled ? '' : undefined} data-ruler={state.ruler ? '' : undefined} className={props.className}>
      {props.children}
      {state.ruler ? (
        <div data-slot="number-scrubber-ruler" aria-hidden="true">
          <i data-slot="number-scrubber-marks"></i>
          <i data-slot="number-scrubber-needle"></i>
        </div>
      ) : null}
      <label data-slot="number-scrubber-field">
        <span data-slot="number-scrubber-label">{state.label}</span>
        <input data-slot="number-scrubber-input" type="text" inputMode="decimal" autoComplete="off" role="spinbutton" aria-valuenow={state.value} aria-valuemin={state.min} aria-valuemax={state.max} aria-valuetext={state.said} disabled={state.disabled} />
      </label>
    </div>
  )
}
