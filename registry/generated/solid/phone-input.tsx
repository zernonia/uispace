// Generated from registry/phone-input/phone-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createPhoneInput } from '@uispace/core/phone-input'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/solid/popover'

export interface PhoneInputProps {
  value?: string
  country?: string
  preferred?: string[]
  label?: string
  disabled?: boolean
  onValueChange?: (event: { value: string; country: string; valid: boolean }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function PhoneInput(props: PhoneInputProps) {
  const controller = createPhoneInput({
    value: props.value,
    country: props.country,
    preferred: props.preferred,
    label: props.label,
    disabled: props.disabled,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.country, (value) => controller.setCountry(value))
  createEffect(() => props.preferred, (value) => controller.setPreferred(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.disabled, (value) => controller.setDisabled(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'phone-input', controller: controller, agent: {'actions':{'pick':'Choose the country: pass its two-letter code.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="phone-input" role="group" data-us="" ref={root} aria-label={state().label} data-valid={state().valid ? '' : undefined} data-disabled={state().disabled ? '' : undefined} class={props.class}>
      <Popover open={state().open} onOpenChange={($value: any) => controller.setOpen($value)}>
        <PopoverTrigger data-part="phone-input-country" aria-label={state().countryLabel} disabled={state().disabled}>
          <span data-slot="phone-input-flag" aria-hidden="true">{state().flag}</span>
          <span data-slot="phone-input-dial" aria-hidden="true">{state().dial}</span>
          <i data-slot="phone-input-arrow" aria-hidden="true"></i>
        </PopoverTrigger>
        <PopoverContent data-part="phone-input-picker" aria-label="Country" data-us="" side="bottom" align="start">
          <input data-slot="phone-input-search" type="search" placeholder="Search a country or code" autocomplete="off" role="combobox" aria-label="Search a country or code" aria-expanded="true" aria-controls="phone-input-countries" aria-autocomplete="list" aria-activedescendant={state().activeId} />
          <div data-slot="phone-input-list" id="phone-input-countries" role="listbox" aria-label="Countries">
            <For each={state().options} keyed={(c: any) => c.id}>
              {(c$: () => any) => (
                <div data-slot="phone-input-option" role="option" id={c$().dom} aria-selected={c$().on ? 'true' : 'false'} data-active={c$().active ? '' : undefined} onClick={() => controller.pick(c$().id)}>
                  <span aria-hidden="true">{c$().flag}</span>
                  <b>{c$().name}</b>
                  <small>{c$().dial}</small>
                </div>
              )}
            </For>
          </div>
          <Show when={state().none}>
            <p data-slot="phone-input-empty">No country matches.</p>
          </Show>
        </PopoverContent>
      </Popover>
      <input data-slot="phone-input-field" type="tel" autocomplete="tel-national" placeholder={state().hint} aria-label={state().label} disabled={state().disabled} />
      <span data-slot="phone-input-done" aria-hidden="true"></span>
    </div>
  )
}
