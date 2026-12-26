// Generated from registry/angle-slider/angle-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// A dial you turn by dragging around it (or with the arrow keys) to pick an angle; the arc fills as it turns.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createAngleSlider } from '@uispace/core/angle-slider'

export interface AngleSliderProps {
  value?: number
  step?: number
  onValueChange?: (event: { value: number }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function AngleSlider(props: AngleSliderProps) {
  const controller = createAngleSlider({
    value: props.value,
    step: props.step,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.step, (value) => controller.setStep(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'angle-slider', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="angle-slider" data-us="" ref={root} data-dragging={state().dragging ? '' : undefined} class={props.class} style={{ '--angle': state().value + 'deg' }}>
      <div data-slot="angle-slider-dial">
        <span data-slot="angle-slider-arc" aria-hidden="true"></span>
        <span data-slot="angle-slider-hand">
          <span role="slider" tabindex="0" data-slot="angle-slider-thumb" aria-label="Angle" aria-valuemin="0" aria-valuemax="359" aria-valuenow={state().value} aria-valuetext={state().value + ' degrees'}></span>
        </span>
        <span data-slot="angle-slider-value">{state().value}°</span>
      </div>
    </div>
  )
}
