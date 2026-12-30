// Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
import { createApiKey } from '@uispace/core/api-key'

export interface ApiKeyProps {
  value: string
  name?: string
  created?: string
  keyPrefix?: string
  onRotate?: (event: { previous: string }) => void
  onCopy?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function ApiKey(props: ApiKeyProps) {
  const controller = createApiKey({
    value: props.value,
    name: props.name,
    created: props.created,
    keyPrefix: props.keyPrefix,
    onRotate: (event) => props.onRotate?.(event),
    onCopy: (event) => props.onCopy?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.name, (value) => controller.setName(value))
  createEffect(() => props.created, (value) => controller.setCreated(value))
  createEffect(() => props.keyPrefix, (value) => controller.setKeyPrefix(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'api-key', controller: controller, agent: {'actions':{'reveal':'Show or mask the key.','copy':'Copy the key to the clipboard.','rotate':'Replace the API key with a new one. The old key stops being shown.'},'confirm':{'rotate':'Replace the API key with a new one.'},'secret':['display']} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="api-key" data-us="" ref={root} data-rolling={state().rolling ? '' : undefined} class={props.class}>
      <div data-slot="api-key-head">
        <b>{state().name}</b>
        <Show when={state().created}>
          <small>{state().created}</small>
        </Show>
      </div>
      <div data-slot="api-key-field">
        <code data-slot="api-key-value" data-shown={state().shown ? '' : undefined}>{state().display}</code>
        <button type="button" data-slot="api-key-reveal" aria-label={state().toggle} aria-pressed={state().shown ? 'true' : 'false'} onClick={() => controller.reveal()}></button>
        <button type="button" data-slot="api-key-copy" data-copied={state().copied ? '' : undefined} onClick={() => controller.copy()}><span aria-live="polite">{state().copyLabel}</span></button>
      </div>
      <button type="button" data-slot="api-key-rotate" data-agent-confirm="Replace the API key with a new one." onClick={() => controller.rotate()}>Roll a new key</button>
    </div>
  )
}
