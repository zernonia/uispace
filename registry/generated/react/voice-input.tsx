'use client'
// Generated from registry/voice-input/voice-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createVoiceInput } from '@uispace/core/voice-input'

export interface VoiceInputProps {
  language?: string
  transcribe?: boolean
  text?: string
  placeholder?: string
  sample?: string
  onStart?: (event: object) => void
  onStop?: (event: { text: string; seconds: number }) => void
  onCancel?: (event: object) => void
  onError?: (event: { reason: 'blocked' | 'missing' }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function VoiceInput(props: VoiceInputProps) {
  const [controller] = useState(() => createVoiceInput({ language: props.language, transcribe: props.transcribe, text: props.text, placeholder: props.placeholder, sample: props.sample }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onStart: props.onStart, onStop: props.onStop, onCancel: props.onCancel, onError: props.onError })
  })
  useEffect(() => controller.setLanguage(props.language), [controller, props.language])
  useEffect(() => controller.setTranscribe(props.transcribe), [controller, props.transcribe])
  useEffect(() => controller.setText(props.text), [controller, props.text])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setSample(props.sample), [controller, props.sample])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'voice-input', controller: controller, agent: {'actions':{'finish':'Stop listening and keep the words.','cancel':'Stop and throw the words away.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="voice-input" role="group" aria-label="Voice input" data-us="" ref={root} data-phase={state.phase} className={props.className}>
      <p data-slot="voice-input-words" aria-live="polite">
        {state.error ? (
          <span data-slot="voice-input-error">{state.error}</span>
        ) : (
          <span>
            {state.text ? (
              <span>{state.said}{' '}<i>{state.next}</i></span>
            ) : (
              <span data-slot="voice-input-hint">{state.on ? 'Listening…' : state.hint}</span>
            )}
          </span>
        )}
      </p>
      <div data-slot="voice-input-bar">
        <button type="button" data-slot="voice-input-cancel" aria-label="Cancel" inert={state.on ? undefined : true} onClick={() => controller.cancel()}></button>
        <canvas data-slot="voice-input-wave" aria-hidden="true"></canvas>
        <time data-slot="voice-input-time">{state.time}</time>
        <button type="button" data-slot="voice-input-button" aria-label={state.label} aria-pressed={state.on ? 'true' : 'false'} aria-busy={state.wait ? 'true' : 'false'} onClick={() => controller.toggle()}><i aria-hidden="true"></i></button>
      </div>
    </div>
  )
}
