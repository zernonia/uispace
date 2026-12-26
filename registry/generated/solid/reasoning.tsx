// Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createReasoning } from '@uispace/core/reasoning'

export interface ReasoningProps {
  text: string
  streaming?: boolean
  duration?: number

  /** Added to the root element's classes. */
  class?: string
}

export function Reasoning(props: ReasoningProps) {
  const controller = createReasoning({
    text: props.text,
    streaming: props.streaming,
    duration: props.duration,
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.streaming, (value) => controller.setStreaming(value))
  createEffect(() => props.duration, (value) => controller.setDuration(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'reasoning', controller: controller, agent: {'actions':{'toggle':'Unfold the thinking, or fold it away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="reasoning" data-us="" ref={root} data-open={state().open ? '' : undefined} data-streaming={state().streaming ? '' : undefined} class={props.class}>
      <button type="button" data-slot="reasoning-trigger" aria-expanded={state().open ? 'true' : 'false'} onClick={() => controller.toggle()}>
        <span data-slot="reasoning-icon" aria-hidden="true"></span>
        <span data-slot="reasoning-label">{state().label}</span>
        <span data-slot="reasoning-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="reasoning-panel">
        <div data-slot="reasoning-content"><p>{state().text}</p></div>
      </div>
    </div>
  )
}
