'use client'
// Generated from registry/reasoning/reasoning.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI model’s thinking, folded away: a shimmering “Thinking…” while it streams, then “Thought for 4 seconds” and it folds itself closed.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createReasoning } from '@uispace/core/reasoning'

export interface ReasoningProps {
  text: string
  streaming?: boolean
  duration?: number

  /** Added to the root element's classes. */
  className?: string
}

export function Reasoning(props: ReasoningProps) {
  const [controller] = useState(() => createReasoning({ text: props.text, streaming: props.streaming, duration: props.duration }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setStreaming(props.streaming), [controller, props.streaming])
  useEffect(() => controller.setDuration(props.duration), [controller, props.duration])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'reasoning', controller: controller, agent: {'actions':{'toggle':'Unfold the thinking, or fold it away.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="reasoning" data-us="" ref={root} data-open={state.open ? '' : undefined} data-streaming={state.streaming ? '' : undefined} className={props.className}>
      <button type="button" data-slot="reasoning-trigger" aria-expanded={state.open ? 'true' : 'false'} onClick={() => controller.toggle()}>
        <span data-slot="reasoning-icon" aria-hidden="true"></span>
        <span data-slot="reasoning-label">{state.label}</span>
        <span data-slot="reasoning-caret" aria-hidden="true"></span>
      </button>
      <div data-slot="reasoning-panel">
        <div data-slot="reasoning-content"><p>{state.text}</p></div>
      </div>
    </div>
  )
}
