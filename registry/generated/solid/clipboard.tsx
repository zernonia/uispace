// Generated from registry/clipboard/clipboard.spec.mjs: edit the spec, then run `pnpm generate`.
// A value (a command, a key, a link) with a copy button whose icon morphs into a check.
import { createEffect, createSignal, onSettled } from 'solid-js'
import { createClipboard } from '@uispace/core/clipboard'

export interface ClipboardProps {
  value: string
  onCopied?: (event: { value: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Clipboard(props: ClipboardProps) {
  const controller = createClipboard({
    value: props.value,
    onCopy: (event) => props.onCopied?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.value, (value) => controller.setValue(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'clipboard', controller: controller, agent: {'actions':{'copy':'Copy the value to the clipboard.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="clipboard" data-us="" ref={root} data-copied={state().copied ? '' : undefined} class={props.class}>
      <code data-slot="clipboard-value">{state().value}</code>
      <button type="button" data-slot="clipboard-button" aria-label={state().label} onClick={() => controller.copy()}><span data-slot="clipboard-icon" aria-hidden="true"></span></button>
      <span data-slot="clipboard-status" aria-live="polite">{state().copied ? 'Copied' : ''}</span>
    </div>
  )
}
