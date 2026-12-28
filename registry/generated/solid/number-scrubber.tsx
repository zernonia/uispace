// Generated from registry/number-scrubber/number-scrubber.spec.mjs: edit the spec, then run `pnpm generate`.
// A number you change by dragging, as design tools do, or by typing it, sums and all. Add the ruler and it is a dial to flick, with whatever you put inside following along.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createNumberScrubber } from '@uispace/core/number-scrubber'

export interface NumberScrubberProps {
  value?: number
  min?: number
  max?: number
  step?: number
  label?: string
  unit?: string
  ruler?: boolean
  disabled?: boolean
  onValueChange?: (event: { value: number }) => void
  onCommit?: (event: { value: number }) => void
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function NumberScrubber(props: NumberScrubberProps) {
  const controller = createNumberScrubber({
    value: props.value,
    min: props.min,
    max: props.max,
    step: props.step,
    label: props.label,
    unit: props.unit,
    ruler: props.ruler,
    disabled: props.disabled,
    onValueChange: (event) => props.onValueChange?.(event),
    onCommit: (event) => props.onCommit?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.min, (value) => controller.setMin(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  createEffect(() => props.step, (value) => controller.setStep(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  createEffect(() => props.unit, (value) => controller.setUnit(value))
  createEffect(() => props.ruler, (value) => controller.setRuler(value))
  createEffect(() => props.disabled, (value) => controller.setDisabled(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'number-scrubber', controller: controller, agent: {'actions':{'set':'Set the number.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="number-scrubber" data-us="" ref={root} data-disabled={state().disabled ? '' : undefined} data-ruler={state().ruler ? '' : undefined} class={props.class}>
      {props.children}
      <Show when={state().ruler}>
        <div data-slot="number-scrubber-ruler" aria-hidden="true">
          <i data-slot="number-scrubber-marks"></i>
          <i data-slot="number-scrubber-needle"></i>
        </div>
      </Show>
      <label data-slot="number-scrubber-field">
        <span data-slot="number-scrubber-label">{state().label}</span>
        <input data-slot="number-scrubber-input" type="text" inputmode="decimal" autocomplete="off" role="spinbutton" aria-valuenow={state().value} aria-valuemin={state().min} aria-valuemax={state().max} aria-valuetext={state().said} disabled={state().disabled} />
      </label>
    </div>
  )
}
