'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts editing, shown while not editing. Its children are its label.
import { type ReactNode } from 'react'
import { useEditableContext } from './editable-context'

export interface EditableEditProps {

  children?: ReactNode
}

export function EditableEdit(props: EditableEditProps) {
  const { controller, state } = useEditableContext('Edit')

  return (
    <>
      {!state.editing ? (
        <button type="button" data-slot="editable-edit" onClick={() => controller.edit()}>
          {props.children ?? (
            'Edit'
          )}
        </button>
      ) : null}
    </>
  )
}
