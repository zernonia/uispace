// Generated from registry/prompt-input/prompt-input.spec.mjs: edit the spec, then run `pnpm generate`.
// The message box of an AI chat: it grows as you write, Enter sends, files show as chips, a model picker, and Stop while a reply streams.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function PromptInput(props: PromptInputProps) {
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
    <form data-slot="prompt-input" data-us="" ref={root} data-loading={state().loading ? '' : undefined} class={props.class}>
      <Show when={state().files.length > 0}>
        <ul data-slot="prompt-input-files">
          <For each={state().files} keyed={(file: any) => file.id}>
            {(file$: () => any) => (
              <li data-slot="prompt-input-chip">
                <span>{file$().name}</span>
                <button type="button" aria-label={'Remove ' + file$().name} onClick={() => controller.detach(file$().id)}></button>
              </li>
            )}
          </For>
        </ul>
      </Show>
      <textarea data-slot="prompt-input-field" aria-label="Message" placeholder={state().placeholder}></textarea>
      <div data-slot="prompt-input-bar">
        <button type="button" data-slot="prompt-input-attach" aria-label="Attach files" onClick={() => controller.browse()}></button>
        <input type="file" multiple="" data-slot="prompt-input-file" tabindex="-1" />
        <Show when={state().models.length > 0}>
          <select data-slot="prompt-input-model" aria-label="Model">
            <For each={state().models} keyed={(m: any) => m.id}>
              {(m$: () => any) => (
                <option value={m$().id}>{m$().label}</option>
              )}
            </For>
          </select>
        </Show>
        <button type="submit" data-slot="prompt-input-send" aria-label={state().loading ? 'Stop' : 'Send'} disabled={!state().loading && !state().canSend}></button>
      </div>
    </form>
  )
}
