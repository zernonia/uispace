'use client'
// Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A value (a command, a key, a link) with a copy button whose icon morphs into a check.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { createClipboard } from '@uiverse/core/clipboard'

export interface ClipboardProps {
  value: string
  onCopied?: (event: { value: string }) => void
}

export function Clipboard(props: ClipboardProps) {
  const [controller] = useState(() => createClipboard({ value: props.value }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onCopy: props.onCopied })
  })
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => {
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="clipboard" ref={root} data-copied={state.copied ? '' : undefined}>
      <code data-slot="clipboard-value">{state.value}</code>
      <button type="button" data-slot="clipboard-button" aria-label={state.label} onClick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      <span data-slot="clipboard-status" aria-live="polite">{state.copied ? 'Copied' : ''}</span>
    </div>
  )
}
