'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The field, while editing: Enter or leaving saves, Escape cancels.
import { useEditableContext } from './editable-context'

export interface EditableInputProps {
}

export function EditableInput() {
  const { state } = useEditableContext('Input')

  return (
    <>
      {state.editing ? (
        <input data-slot="editable-input" aria-label={state.placeholder} />
      ) : null}
    </>
  )
}
