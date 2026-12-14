'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that puts the text back, shown while editing.
import { type ReactNode } from 'react'
import { useEditableContext } from './editable-context'

export interface EditableCancelProps {

  children?: ReactNode
}

export function EditableCancel(props: EditableCancelProps) {
  const { controller, state } = useEditableContext('Cancel')

  return (
    <>
      {state.editing ? (
        <button type="button" data-slot="editable-cancel" onClick={() => controller.cancel()}>
          {props.children ?? (
            'Cancel'
          )}
        </button>
      ) : null}
    </>
  )
}
