// Generated from registry/steps/steps.spec.mjs: edit the spec, then run `pnpm generate`.
// Numbered steps; the line fills toward the current one and finished steps pop a check.
import { createEffect, createSignal, For, onSettled } from 'solid-js'
import { createSteps, type Step } from '@uispace/core/steps'

export interface StepsProps {
  items: Step[]
  current?: number

  /** Added to the root element's classes. */
  class?: string
}

export function Steps(props: StepsProps) {
  const controller = createSteps({
    items: props.items,
    current: props.current,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['ol']

  createEffect(() => props.items, (value) => controller.setItems(value))
  createEffect(() => props.current, (value) => controller.setCurrent(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'steps', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <ol data-slot="steps" data-us="" ref={root} class={props.class}>
      <span data-slot="steps-line" aria-hidden="true"></span>
      <For each={state().steps} keyed={(step: any) => step.id}>
        {(step$: () => any) => (
          <li data-slot="steps-item" data-status={step$().status} aria-current={step$().status === 'current' ? 'step' : undefined}>
            <span data-slot="steps-dot">{step$().number}</span>
            <span data-slot="steps-label">{step$().label}</span>
          </li>
        )}
      </For>
    </ol>
  )
}
