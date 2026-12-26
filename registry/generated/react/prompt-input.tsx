'use client'
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'

export interface PromptInputProps {
  value?: string
  placeholder?: string
  loading?: boolean
  models?: PromptModel[]
  model?: string
  onSend?: (event: { text: string; model: string; files: string[] }) => void
  onStop?: (event: { value: string }) => void
  onValueChange?: (event: { value: string }) => void
  onModelChange?: (event: { model: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function PromptInput(props: PromptInputProps) {
  const [controller] = useState(() => createPromptInput({ value: props.value, placeholder: props.placeholder, loading: props.loading, models: props.models, model: props.model }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['form']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend, onStop: props.onStop, onValueChange: props.onValueChange, onModelChange: props.onModelChange })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setLoading(props.loading), [controller, props.loading])
  useEffect(() => controller.setModels(props.models), [controller, props.models])
  useEffect(() => controller.setModel(props.model), [controller, props.model])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'prompt-input', controller: controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <form data-slot="prompt-input" data-us="" ref={root} data-loading={state.loading ? '' : undefined} className={props.className}>
      {state.files.length > 0 ? (
        <ul data-slot="prompt-input-files">
          {state.files.map((file) => (
            <li key={file.id} data-slot="prompt-input-chip">
              <span>{file.name}</span>
              <button type="button" aria-label={'Remove ' + file.name} onClick={() => controller.detach(file.id)}></button>
            </li>
          ))}
        </ul>
      ) : null}
      <textarea data-slot="prompt-input-field" aria-label="Message" placeholder={state.placeholder}></textarea>
      <div data-slot="prompt-input-bar">
        <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" onClick={() => controller.browse()}></button>
        <input type="file" multiple data-slot="prompt-input-file" tabIndex={-1} />
        {state.models.length > 0 ? (
          <select data-slot="prompt-input-model" aria-label="Model">
            {state.models.map((m) => (
              <option key={m.id} value={m.id}>{m.label}</option>
            ))}
          </select>
        ) : null}
        <button type="submit" data-slot="prompt-input-send" aria-label={state.loading ? 'Stop' : 'Send'} disabled={!state.loading && !state.canSend}></button>
      </div>
    </form>
  )
}
