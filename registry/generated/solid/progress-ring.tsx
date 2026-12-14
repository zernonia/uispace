// Generated from registry/progress-ring/progress-ring.spec.mjs: edit the spec, then run `pnpm generate`.
// A circular meter whose arc springs to the value while the number counts along.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createProgressRing } from '@uispace/core/progress-ring'

export interface ProgressRingProps {
  value: number
  max?: number
}

export function ProgressRing(props: ProgressRingProps) {
  const controller = createProgressRing({
    value: props.value,
    max: props.max,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.max, (value) => controller.setMax(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'progress-ring', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="progress-ring" role="progressbar" aria-label="Progress" aria-valuemin="0" ref={root} aria-valuemax={state().max} aria-valuenow={state().value}>
      <span data-slot="progress-ring-value">{state().label}</span>
    </div>
  )
}
