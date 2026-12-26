'use client'
// Generated from registry/masked-input/masked-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A field that shapes what you type: card numbers, dates, licence keys and money, with the caret always where you left it.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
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
  className?: string
}

export function MaskedInput(props: MaskedInputProps) {
  const [controller] = useState(() => createMaskedInput({ value: props.value, mask: props.mask, preset: props.preset, currency: props.currency, locale: props.locale, placeholder: props.placeholder, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setMask(props.mask), [controller, props.mask])
  useEffect(() => controller.setPreset(props.preset), [controller, props.preset])
  useEffect(() => controller.setCurrency(props.currency), [controller, props.currency])
  useEffect(() => controller.setLocale(props.locale), [controller, props.locale])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'masked-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="masked-input" data-us="" ref={root} data-complete={state.complete ? '' : undefined} className={props.className}>
      {state.before ? (
        <span data-slot="masked-input-unit" aria-hidden="true">{state.before}</span>
      ) : null}
      <div data-slot="masked-input-box">
        <span data-slot="masked-input-ghost" aria-hidden="true"><i>{state.value}</i>{state.rest}</span>
        <input data-slot="masked-input-field" type="text" inputMode={state.mode} autoComplete={state.auto} placeholder={state.hint} aria-label={state.label} />
      </div>
      {state.after ? (
        <span data-slot="masked-input-unit" aria-hidden="true">{state.after}</span>
      ) : null}
      <span data-slot="masked-input-done" aria-hidden="true"></span>
    </div>
  )
}
