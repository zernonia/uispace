// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// Text that becomes a field when clicked: Enter or leaving saves, Escape cancels.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createEditable } from '@uispace/core/editable'

export interface EditableProps {
  value: string
  placeholder?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Editable(props: EditableProps) {
  const controller = createEditable({
    value: props.value,
    placeholder: props.placeholder,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'editable', controller: controller, agent: {'actions':{'edit':'Turn the text into a field.','submit':'Save what is in the field.','cancel':'Put the text back as it was.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="editable" data-us="" ref={root} data-editing={state().editing ? '' : undefined} class={props.class}>
      <Show when={state().editing} fallback={<button type="button" data-slot="editable-preview" data-placeholder={state().value ? undefined : ''} onClick={() => controller.edit()}>
        {state().value || state().placeholder}
        <span data-slot="editable-icon" aria-hidden="true"></span>
      </button>}>
        <input data-slot="editable-input" aria-label={state().placeholder} />
      </Show>
    </div>
  )
}
