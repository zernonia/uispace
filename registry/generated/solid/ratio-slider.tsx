// Generated from registry/ratio-slider/ratio-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// One bar split in two: drag the divider, press the bar or use the arrow keys to set the ratio; labels step off the bar when their side gets narrow.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createRatioSlider } from '@uispace/core/ratio-slider'

export interface RatioSliderProps {
  value?: number
  leftLabel?: string
  rightLabel?: string
  step?: number
  disabled?: boolean
  sound?: boolean
  onChange?: (event: { value: number; left: number; right: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function RatioSlider(props: RatioSliderProps) {
  const controller = createRatioSlider({
    value: props.value,
    leftLabel: props.leftLabel,
    rightLabel: props.rightLabel,
    step: props.step,
    disabled: props.disabled,
    sound: props.sound,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.leftLabel, (value) => controller.setLeftLabel(value))
  createEffect(() => props.rightLabel, (value) => controller.setRightLabel(value))
  createEffect(() => props.step, (value) => controller.setStep(value))
  createEffect(() => props.disabled, (value) => controller.setDisabled(value))
  createEffect(() => props.sound, (value) => controller.setSound(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ratio-slider', controller: controller, agent: {'actions':{'to':'Set the ratio, 0 to 100.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="ratio-slider" data-us="" ref={root} data-disabled={state().disabled ? '' : undefined} data-compact-left={state().compactLeft ? '' : undefined} data-compact-right={state().compactRight ? '' : undefined} class={props.class}>
      <div data-slot="ratio-slider-bar">
        <div data-slot="ratio-slider-left">
          <span data-slot="ratio-slider-label"><b>{state().leftLabel}</b><small>{state().value}%</small></span>
        </div>
        <span data-slot="ratio-slider-handle" role="slider" aria-valuemin="0" aria-valuemax="100" tabindex={state().disabled ? -1 : 0} aria-disabled={state().disabled ? 'true' : undefined} aria-label={state().label} aria-valuenow={state().value} aria-valuetext={state().valueText}></span>
        <div data-slot="ratio-slider-right">
          <span data-slot="ratio-slider-label"><b>{state().rightLabel}</b><small>{state().right}%</small></span>
        </div>
      </div>
    </div>
  )
}
