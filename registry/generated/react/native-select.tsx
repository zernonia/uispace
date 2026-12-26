'use client'
// Generated from registry/native-select/native-select.spec.mjs: edit the spec, then run `pnpm generate`.
// The platform's own select, styled to match: best for forms and phones.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createNativeSelect, type SelectOption } from '@uispace/core/native-select'

export interface NativeSelectProps {
  options: SelectOption[]
  value?: string
  placeholder?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function NativeSelect(props: NativeSelectProps) {
  const [controller] = useState(() => createNativeSelect({ options: props.options, value: props.value, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onChange: props.onValueChange })
  })
  useEffect(() => controller.setItems(props.options), [controller, props.options])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'native-select', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="native-select" data-us="" ref={root} className={props.className}>
      <select data-slot="native-select-field" aria-label={state.placeholder ?? 'Choose'}>
        {state.placeholder ? (
          <option value="" disabled>{state.placeholder}</option>
        ) : null}
        {state.options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}
