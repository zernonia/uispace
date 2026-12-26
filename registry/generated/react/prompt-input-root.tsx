'use client'
// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { createPromptInput, type PromptModel } from '@uispace/core/prompt-input'
import { PromptInputContext } from './prompt-input-context'

export interface PromptInputRootProps {
  value?: string
  placeholder?: string
  loading?: boolean
  models?: PromptModel[]
  model?: string
  onSend?: (event: { text: string; model: string; files: string[] }) => void
  onStop?: (event: { value: string }) => void
  onValueChange?: (event: { value: string }) => void
  onModelChange?: (event: { model: string }) => void
  children?: ReactNode
  /** Added to the root element's classes. */
  className?: string
}

export function PromptInputRoot(props: PromptInputRootProps) {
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
    <PromptInputContext.Provider value={{ controller, state }}>
      <form data-slot="prompt-input" data-us="" ref={root} data-loading={state.loading ? '' : undefined} className={props.className}>
        {props.children}
        <input type="file" multiple data-slot="prompt-input-file" tabIndex={-1} />
      </form>
    </PromptInputContext.Provider>
  )
}
