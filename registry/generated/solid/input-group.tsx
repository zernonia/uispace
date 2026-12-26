// Generated from registry/input-group/input-group.spec.mjs: edit the spec, then run `pnpm generate`.
// A text field with addons inside its border: an icon, a prefix like https://, a unit or a button.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createInputGroup } from '@uispace/core/input-group'

export interface InputGroupProps {
  value?: string
  placeholder?: string
  type?: string
  onValueChange?: (event: { value: string }) => void
  prefix?: JSX.Element
  suffix?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function InputGroup(props: InputGroupProps) {
  const controller = createInputGroup({
    value: props.value,
    placeholder: props.placeholder,
    type: props.type,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['label']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.type, (value) => controller.setType(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'input-group', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <label data-slot="input-group" data-us="" ref={root} class={props.class}>
      <span data-slot="input-group-addon" data-side="start">{props.prefix}</span>
      <input data-slot="input" type={state().type} placeholder={state().placeholder} />
      <span data-slot="input-group-addon" data-side="end">{props.suffix}</span>
    </label>
  )
}
