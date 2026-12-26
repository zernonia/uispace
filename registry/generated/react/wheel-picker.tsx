'use client'
// Generated from registry/wheel-picker/wheel-picker.spec.mjs: edit the spec, then run `pnpm generate`.
// Values on a drum, like a phone’s time picker: flick a column and it lands where the throw carries it. For times, dates, sizes or anything in columns.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createWheelPicker, type WheelColumn } from '@uispace/core/wheel-picker'

export interface WheelPickerProps {
  columns: WheelColumn[]
  value?: string[]
  label?: string
  onValueChange?: (event: { value: string[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function WheelPicker(props: WheelPickerProps) {
  const [controller] = useState(() => createWheelPicker({ columns: props.columns, value: props.value, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setColumns(props.columns), [controller, props.columns])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'wheel-picker', controller: controller, agent: {'actions':{'pick':'Turn a column to a value: pass the column id and the value.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="wheel-picker" role="group" data-us="" ref={root} aria-label={state.label} className={props.className}>
      {state.columns.map((c) => (
        <div key={c.id} data-slot="wheel-picker-column" role="spinbutton" tabIndex={0} aria-valuemin={0} data-id={c.id} aria-label={c.label} aria-valuenow={c.index} aria-valuemax={c.last} aria-valuetext={c.text}>
          <div data-slot="wheel-picker-drum" aria-hidden="true">
            {c.options.map((o) => (
              <span key={o.id} data-slot="wheel-picker-option" data-active={o.on ? '' : undefined} style={{ '--i': o.i } as CSSProperties}>{o.label}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
