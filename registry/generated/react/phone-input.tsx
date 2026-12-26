'use client'
// Generated from registry/phone-input/phone-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A phone number field with a searchable country list. Numbers take their country’s spacing as you type, and pasting one with its + code finds the country.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPhoneInput } from '@uispace/core/phone-input'

import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover'

export interface PhoneInputProps {
  value?: string
  country?: string
  preferred?: string[]
  label?: string
  disabled?: boolean
  onValueChange?: (event: { value: string; country: string; valid: boolean }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PhoneInput(props: PhoneInputProps) {
  const [controller] = useState(() => createPhoneInput({ value: props.value, country: props.country, preferred: props.preferred, label: props.label, disabled: props.disabled }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setCountry(props.country), [controller, props.country])
  useEffect(() => controller.setPreferred(props.preferred), [controller, props.preferred])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => controller.setDisabled(props.disabled), [controller, props.disabled])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'phone-input', controller: controller, agent: {'actions':{'pick':'Choose the country: pass its two-letter code.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="phone-input" role="group" data-us="" ref={root} aria-label={state.label} data-valid={state.valid ? '' : undefined} data-disabled={state.disabled ? '' : undefined} className={props.className}>
      <Popover open={state.open} onOpenChange={($value: any) => controller.setOpen($value)}>
        <PopoverTrigger data-part="phone-input-country" aria-label={state.countryLabel} disabled={state.disabled}>
          <span data-slot="phone-input-flag" aria-hidden="true">{state.flag}</span>
          <span data-slot="phone-input-dial" aria-hidden="true">{state.dial}</span>
          <i data-slot="phone-input-arrow" aria-hidden="true"></i>
        </PopoverTrigger>
        <PopoverContent data-part="phone-input-picker" aria-label="Country" data-us="" side="bottom" align="start">
          <input data-slot="phone-input-search" type="search" placeholder="Search a country or code" autoComplete="off" role="combobox" aria-label="Search a country or code" aria-expanded="true" aria-controls="phone-input-countries" aria-autocomplete="list" aria-activedescendant={state.activeId} />
          <div data-slot="phone-input-list" id="phone-input-countries" role="listbox" aria-label="Countries">
            {state.options.map((c) => (
              <div key={c.id} data-slot="phone-input-option" role="option" id={c.dom} aria-selected={c.on ? 'true' : 'false'} data-active={c.active ? '' : undefined} onClick={() => controller.pick(c.id)}>
                <span aria-hidden="true">{c.flag}</span>
                <b>{c.name}</b>
                <small>{c.dial}</small>
              </div>
            ))}
          </div>
          {state.none ? (
            <p data-slot="phone-input-empty">No country matches.</p>
          ) : null}
        </PopoverContent>
      </Popover>
      <input data-slot="phone-input-field" type="tel" autoComplete="tel-national" placeholder={state.hint} aria-label={state.label} disabled={state.disabled} />
      <span data-slot="phone-input-done" aria-hidden="true"></span>
    </div>
  )
}
