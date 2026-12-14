'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The text, shown until it is edited; a click edits it. Its children replace the text.
import { type ReactNode } from 'react'
import { useEditableContext } from './editable-context'

export interface EditablePreviewProps {

  children?: ReactNode
}

export function EditablePreview(props: EditablePreviewProps) {
  const { controller, state } = useEditableContext('Preview')

  return (
    <>
      {!state.editing ? (
        <button type="button" data-slot="editable-preview" data-placeholder={state.value ? undefined : ''} onClick={() => controller.edit()}>
          {props.children ?? (
            <>
              {state.value || state.placeholder}
            </>
          )}
          <span data-slot="editable-icon" aria-hidden="true"></span>
        </button>
      ) : null}
    </>
  )
}
