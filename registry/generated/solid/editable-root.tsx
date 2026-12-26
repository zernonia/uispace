// Generated from registry/editable/editable.spec.mjs: edit the spec, then run `pnpm generate`.
// The editable as parts: holds the value and reports a saved change (`valueChange`). Put a Preview and an Input inside, and buttons if you want them.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createEditable } from '@uispace/core/editable'
import { EditableContext } from './editable-context'

export interface EditableRootProps {
  value: string
  placeholder?: string
  onValueChange?: (event: { value: string }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function EditableRoot(props: EditableRootProps) {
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
    <EditableContext value={{ controller, state }}>
      <div data-slot="editable" data-us="" ref={root} data-editing={state().editing ? '' : undefined} class={props.class}>{props.children}</div>
    </EditableContext>
  )
}
