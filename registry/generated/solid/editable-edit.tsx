// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that starts editing, shown while not editing. Its children are its label.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEditableContext } from './editable-context'

export interface EditableEditProps {

  children?: JSX.Element
}

export function EditableEdit(props: EditableEditProps) {
  const { controller, state } = useEditableContext('Edit')

  return (
    <Show when={!state().editing}>
      <button type="button" data-slot="editable-edit" onClick={() => controller.edit()}>
        {props.children ?? (
          'Edit'
        )}
      </button>
    </Show>
  )
}
