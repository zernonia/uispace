// Generated from registry/native-select/native-select.spec.mjs: edit the spec, then run `pnpm generate`.
// The platform's own select, styled to match: best for forms and phones.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createNativeSelect, type SelectOption } from '@uispace/core/native-select'

export interface NativeSelectProps {
  options: SelectOption[]
  value?: string
  placeholder?: string
  onValueChange?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function NativeSelect(props: NativeSelectProps) {
  const controller = createNativeSelect({
    options: props.options,
    value: props.value,
    placeholder: props.placeholder,
    onChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.options, (value) => controller.setItems(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'native-select', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="native-select" data-us="" ref={root} class={props.class}>
      <select data-slot="native-select-field" aria-label={state().placeholder ?? 'Choose'}>
        <Show when={state().placeholder}>
          <option value="" disabled="">{state().placeholder}</option>
        </Show>
        <For each={state().options} keyed={(option: any) => option.value}>
          {(option$: () => any) => (
            <option value={option$().value} disabled={option$().disabled}>{option$().label}</option>
          )}
        </For>
      </select>
    </div>
  )
}
