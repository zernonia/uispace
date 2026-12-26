'use client'
// Generated from registry/streaming-message/streaming-message.spec.mjs: edit the spec, then run `pnpm generate`.
// An AI answer that writes itself in, word by word, as real markdown at a steady pace. Then copy it, rate it, try again, or go back to the last answer.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createStreamingMessage } from '@uispace/core/streaming-message'

export interface StreamingMessageProps {
  answers: string[]
  index?: number
  streaming?: boolean
  speed?: number
  writeIn?: boolean
  onRetry?: (event: object) => void
  onRate?: (event: { value: 'up' | 'down' | null }) => void
  onAnswerChange?: (event: { index: number }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function StreamingMessage(props: StreamingMessageProps) {
  const [controller] = useState(() => createStreamingMessage({ answers: props.answers, index: props.index, streaming: props.streaming, speed: props.speed, writeIn: props.writeIn }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['article']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRetry: props.onRetry, onRate: props.onRate, onAnswerChange: props.onAnswerChange })
  })
  useEffect(() => controller.setAnswers(props.answers), [controller, props.answers])
  useEffect(() => controller.setIndex(props.index), [controller, props.index])
  useEffect(() => controller.setStreaming(props.streaming), [controller, props.streaming])
  useEffect(() => controller.setSpeed(props.speed), [controller, props.speed])
  useEffect(() => controller.setWriteIn(props.writeIn), [controller, props.writeIn])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'streaming-message', controller: controller, agent: {'actions':{'copy':'Copy the answer.','retry':'Ask for another answer.','rate':'Rate the answer: pass \'up\' or \'down\'.','turn':'Show the answer before (-1) or after (1).','skip':'Show the rest at once.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <article data-slot="streaming-message" data-us="" ref={root} data-busy={state.busy ? '' : undefined} aria-busy={state.busy ? 'true' : 'false'} className={props.className}>
      <div data-slot="streaming-message-text"></div>
      <footer data-slot="streaming-message-actions" inert={state.busy ? true : undefined}>
        {state.many ? (
          <span data-slot="streaming-message-turn">
            <button type="button" data-icon="back" aria-label="Previous answer" disabled={state.first} onClick={() => controller.turn(-1)}></button>
            <span aria-live="polite">{state.place}</span>
            <button type="button" data-icon="on" aria-label="Next answer" disabled={state.last} onClick={() => controller.turn(1)}></button>
          </span>
        ) : null}
        <button type="button" data-icon={state.copied ? 'done' : 'copy'} aria-label={state.copied ? 'Copied' : 'Copy'} onClick={() => controller.copy()}></button>
        <button type="button" data-icon="up" aria-label="Good answer" aria-pressed={state.up ? 'true' : 'false'} onClick={() => controller.rate('up')}></button>
        <button type="button" data-icon="down" aria-label="Bad answer" aria-pressed={state.down ? 'true' : 'false'} onClick={() => controller.rate('down')}></button>
        <button type="button" data-icon="retry" aria-label="Try again" onClick={() => controller.retry()}></button>
      </footer>
    </article>
  )
}
