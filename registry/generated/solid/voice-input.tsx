// Generated from registry/voice-input/voice-input.spec.mjs: edit the spec, then run `pnpm generate`.
// Talk instead of typing: the microphone opens into a live drawing of your voice, with the words arriving as you say them.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function VoiceInput(props: VoiceInputProps) {
  const controller = createVoiceInput({
    language: props.language,
    transcribe: props.transcribe,
    text: props.text,
    placeholder: props.placeholder,
    sample: props.sample,
    onStart: (event) => props.onStart?.(event),
    onStop: (event) => props.onStop?.(event),
    onCancel: (event) => props.onCancel?.(event),
    onError: (event) => props.onError?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.language, (value) => controller.setLanguage(value))
  createEffect(() => props.transcribe, (value) => controller.setTranscribe(value))
  createEffect(() => props.text, (value) => controller.setText(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.sample, (value) => controller.setSample(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'voice-input', controller: controller, agent: {'actions':{'finish':'Stop listening and keep the words.','cancel':'Stop and throw the words away.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="voice-input" role="group" aria-label="Voice input" data-us="" ref={root} data-phase={state().phase} class={props.class}>
      <p data-slot="voice-input-words" aria-live="polite">
        <Show when={state().error} fallback={<span>
          <Show when={state().text} fallback={<span data-slot="voice-input-hint">{state().on ? 'Listening…' : state().hint}</span>}>
            <span>{state().said}{' '}<i>{state().next}</i></span>
          </Show>
        </span>}>
          <span data-slot="voice-input-error">{state().error}</span>
        </Show>
      </p>
      <div data-slot="voice-input-bar">
        <button type="button" data-slot="voice-input-cancel" aria-label="Cancel" inert={state().on ? undefined : true} onClick={() => controller.cancel()}></button>
        <canvas data-slot="voice-input-wave" aria-hidden="true"></canvas>
        <time data-slot="voice-input-time">{state().time}</time>
        <button type="button" data-slot="voice-input-button" aria-label={state().label} aria-pressed={state().on ? 'true' : 'false'} aria-busy={state().wait ? 'true' : 'false'} onClick={() => controller.toggle()}><i aria-hidden="true"></i></button>
      </div>
    </div>
  )
}
