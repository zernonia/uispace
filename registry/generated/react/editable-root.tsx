'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The editable as parts: holds the value and reports a saved change (`valueChange`). Put a Preview and an Input inside, and buttons if you want them.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createEditable } from '@uispace/core/editable'
import { EditableContext } from './editable-context'

export interface EditableRootProps {
  value: string
  placeholder?: string
  onValueChange?: (event: { value: string }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function EditableRoot(props: EditableRootProps) {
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
    <EditableContext.Provider value={{ controller, state }}>
      <div data-slot="editable" data-us="" ref={root} data-editing={state.editing ? '' : undefined} className={props.className}>{props.children}</div>
    </EditableContext.Provider>
  )
}
