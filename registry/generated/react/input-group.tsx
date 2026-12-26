'use client'
// Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createInputGroup } from '@uispace/core/input-group'

export interface InputGroupProps {
  value?: string
  placeholder?: string
  type?: string
  onValueChange?: (event: { value: string }) => void
  prefix?: ReactNode
  suffix?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function InputGroup(props: InputGroupProps) {
  const [controller] = useState(() => createInputGroup({ value: props.value, placeholder: props.placeholder, type: props.type }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['label']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setType(props.type), [controller, props.type])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'input-group', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <label data-slot="input-group" data-us="" ref={root} className={props.className}>
      <span data-slot="input-group-addon" data-side="start">{props.prefix}</span>
      <input data-slot="input" type={state.type} placeholder={state.placeholder} />
      <span data-slot="input-group-addon" data-side="end">{props.suffix}</span>
    </label>
  )
}
