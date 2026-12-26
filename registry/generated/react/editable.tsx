'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createEditable } from '@uispace/core/editable'

export interface EditableProps {
  value: string
  placeholder?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Editable(props: EditableProps) {
  const [controller] = useState(() => createEditable({ value: props.value, placeholder: props.placeholder }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'editable', controller: controller, agent: {'actions':{'edit':'Turn the text into a field.','submit':'Save what is in the field.','cancel':'Put the text back as it was.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="editable" data-us="" ref={root} data-editing={state.editing ? '' : undefined} className={props.className}>
      {state.editing ? (
        <input data-slot="editable-input" aria-label={state.placeholder} />
      ) : (
        <button type="button" data-slot="editable-preview" data-placeholder={state.value ? undefined : ''} onClick={() => controller.edit()}>
          {state.value || state.placeholder}
          <span data-slot="editable-icon" aria-hidden="true"></span>
        </button>
      )}
    </div>
  )
}
