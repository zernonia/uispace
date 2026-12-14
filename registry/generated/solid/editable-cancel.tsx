// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that puts the text back, shown while editing.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEditableContext } from './editable-context'

export interface EditableCancelProps {

  children?: JSX.Element
}

export function EditableCancel(props: EditableCancelProps) {
  const { controller, state } = useEditableContext('Cancel')

  return (
    <Show when={state().editing}>
      <button type="button" data-slot="editable-cancel" onClick={() => controller.cancel()}>
        {props.children ?? (
          'Cancel'
        )}
      </button>
    </Show>
  )
}
