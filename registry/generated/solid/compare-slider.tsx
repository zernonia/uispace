// Generated from registry/compare-slider/compare-slider.spec.mjs: edit the spec, then run `pnpm generate`.
// Two layers, before and after: drag anywhere (or use the arrow keys) to wipe between them.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createCompareSlider } from '@uispace/core/compare-slider'

export interface CompareSliderProps {
  position?: number
  onChange?: (event: { position: number }) => void
  before?: JSX.Element
  after?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function CompareSlider(props: CompareSliderProps) {
  const controller = createCompareSlider({
    position: props.position,
    onChange: (event) => props.onChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.position, (value) => controller.setPosition(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'compare-slider', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="compare-slider" tabindex="0" role="slider" aria-label="Before and after" aria-valuemin="0" aria-valuemax="100" data-us="" ref={root} aria-valuenow={state().rounded} aria-valuetext={state().label} class={props.class}>
      <div data-slot="compare-slider-after">{props.after}</div>
      <div data-slot="compare-slider-before">{props.before}</div>
      <span data-slot="compare-slider-handle" aria-hidden="true"></span>
    </div>
  )
}
