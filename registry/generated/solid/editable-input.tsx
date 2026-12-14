// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The field, while editing: Enter or leaving saves, Escape cancels.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEditableContext } from './editable-context'

export interface EditableInputProps {
}

export function EditableInput() {
  const { state } = useEditableContext('Input')

  return (
    <Show when={state().editing}>
      <input data-slot="editable-input" aria-label={state().placeholder} />
    </Show>
  )
}
