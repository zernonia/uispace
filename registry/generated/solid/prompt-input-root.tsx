// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The prompt input as parts: a form that holds the text, files and model, and reports `send`, `stop` and the changes. Put a Textarea and a Submit inside, and the rest where you like.
import { createEffect, createSignal, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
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
  children?: JSX.Element
  /** Added to the root element's classes. */
  class?: string
}

export function PromptInputRoot(props: PromptInputRootProps) {
  const controller = createPromptInput({
    value: props.value,
    placeholder: props.placeholder,
    loading: props.loading,
    models: props.models,
    model: props.model,
    onSend: (event) => props.onSend?.(event),
    onStop: (event) => props.onStop?.(event),
    onValueChange: (event) => props.onValueChange?.(event),
    onModelChange: (event) => props.onModelChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['form']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.loading, (value) => controller.setLoading(value))
  createEffect(() => props.models, (value) => controller.setModels(value))
  createEffect(() => props.model, (value) => controller.setModel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'prompt-input', controller: controller, agent: {'actions':{'detach':'Take an attached file off the message: pass its id.','submit':'Send the message as written.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <PromptInputContext value={{ controller, state }}>
      <form data-slot="prompt-input" data-us="" ref={root} data-loading={state().loading ? '' : undefined} class={props.class}>
        {props.children}
        <input type="file" multiple="" data-slot="prompt-input-file" tabindex="-1" />
      </form>
    </PromptInputContext>
  )
}
