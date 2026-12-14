'use client'
// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that saves, shown while editing.
import { type ReactNode } from 'react'
import { useEditableContext } from './editable-context'

export interface EditableSubmitProps {

  children?: ReactNode
}

export function EditableSubmit(props: EditableSubmitProps) {
  const { controller, state } = useEditableContext('Submit')

  return (
    <>
      {state.editing ? (
        <button type="button" data-slot="editable-submit" onClick={() => controller.submit()}>
          {props.children ?? (
            'Save'
          )}
        </button>
      ) : null}
    </>
  )
}
