// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// A button that saves, shown while editing.
import { Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { useEditableContext } from './editable-context'

export interface EditableSubmitProps {

  children?: JSX.Element
}

export function EditableSubmit(props: EditableSubmitProps) {
  const { controller, state } = useEditableContext('Submit')

  return (
    <Show when={state().editing}>
      <button type="button" data-slot="editable-submit" onClick={() => controller.submit()}>
        {props.children ?? (
          'Save'
        )}
      </button>
    </Show>
  )
}
