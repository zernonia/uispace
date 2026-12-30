'use client'
// Generated from registry/api-key/api-key.spec.mjs: edit the spec, then run `pnpm generate`.
// An API key field: masked until revealed, copied with a tick, and rolled into a new key whose characters scramble into place.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createApiKey } from '@uispace/core/api-key'

export interface ApiKeyProps {
  value: string
  name?: string
  created?: string
  keyPrefix?: string
  onRotate?: (event: { previous: string }) => void
  onCopy?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function ApiKey(props: ApiKeyProps) {
  const [controller] = useState(() => createApiKey({ value: props.value, name: props.name, created: props.created, keyPrefix: props.keyPrefix }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onRotate: props.onRotate, onCopy: props.onCopy })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setName(props.name), [controller, props.name])
  useEffect(() => controller.setCreated(props.created), [controller, props.created])
  useEffect(() => controller.setKeyPrefix(props.keyPrefix), [controller, props.keyPrefix])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'api-key', controller: controller, agent: {'actions':{'reveal':'Show or mask the key.','copy':'Copy the key to the clipboard.','rotate':'Replace the API key with a new one. The old key stops being shown.'},'confirm':{'rotate':'Replace the API key with a new one.'},'secret':['display']} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="api-key" data-us="" ref={root} data-rolling={state.rolling ? '' : undefined} className={props.className}>
      <div data-slot="api-key-head">
        <b>{state.name}</b>
        {state.created ? (
          <small>{state.created}</small>
        ) : null}
      </div>
      <div data-slot="api-key-field">
        <code data-slot="api-key-value" data-shown={state.shown ? '' : undefined}>{state.display}</code>
        <button type="button" data-slot="api-key-reveal" aria-label={state.toggle} aria-pressed={state.shown ? 'true' : 'false'} onClick={() => controller.reveal()}></button>
        <button type="button" data-slot="api-key-copy" data-copied={state.copied ? '' : undefined} onClick={() => controller.copy()}><span aria-live="polite">{state.copyLabel}</span></button>
      </div>
      <button type="button" data-slot="api-key-rotate" data-agent-confirm="Replace the API key with a new one." onClick={() => controller.rotate()}>Roll a new key</button>
    </div>
  )
}
