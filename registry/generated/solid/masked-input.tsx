// Generated from registry/masked-input/masked-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createMaskedInput, type MaskPreset } from '@uispace/core/masked-input'

export interface MaskedInputProps {
  value?: string
  mask?: string
  preset?: MaskPreset
  currency?: string
  locale?: string
  placeholder?: string
  label?: string
  onValueChange?: (event: { value: string; raw: string; complete: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function MaskedInput(props: MaskedInputProps) {
  const controller = createMaskedInput({
    value: props.value,
    mask: props.mask,
    preset: props.preset,
    currency: props.currency,
    locale: props.locale,
    placeholder: props.placeholder,
    label: props.label,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.mask, (value) => controller.setMask(value))
  createEffect(() => props.preset, (value) => controller.setPreset(value))
  createEffect(() => props.currency, (value) => controller.setCurrency(value))
  createEffect(() => props.locale, (value) => controller.setLocale(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'masked-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="masked-input" data-us="" ref={root} data-complete={state().complete ? '' : undefined} class={props.class}>
      <Show when={state().before}>
        <span data-slot="masked-input-unit" aria-hidden="true">{state().before}</span>
      </Show>
      <div data-slot="masked-input-box">
        <span data-slot="masked-input-ghost" aria-hidden="true"><i>{state().value}</i>{state().rest}</span>
        <input data-slot="masked-input-field" type="text" inputmode={state().mode} autocomplete={state().auto} placeholder={state().hint} aria-label={state().label} />
      </div>
      <Show when={state().after}>
        <span data-slot="masked-input-unit" aria-hidden="true">{state().after}</span>
      </Show>
      <span data-slot="masked-input-done" aria-hidden="true"></span>
    </div>
  )
}
