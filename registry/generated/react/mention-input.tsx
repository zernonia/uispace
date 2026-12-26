'use client'
// Generated from registry/mention-input/mention-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { createMentionInput, type MentionTrigger, type Mention } from '@uispace/core/mention-input'

export interface MentionInputProps {
  triggers: MentionTrigger[]
  value?: string
  placeholder?: string
  label?: string
  onValueChange?: (event: { value: string; mentions: Mention[] }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function MentionInput(props: MentionInputProps) {
  const [controller] = useState(() => createMentionInput({ triggers: props.triggers, value: props.value, placeholder: props.placeholder, label: props.label }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onValueChange: props.onValueChange })
  })
  useEffect(() => controller.setTriggers(props.triggers), [controller, props.triggers])
  useEffect(() => controller.setValue(props.value), [controller, props.value])
  useEffect(() => controller.setPlaceholder(props.placeholder), [controller, props.placeholder])
  useEffect(() => controller.setLabel(props.label), [controller, props.label])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'mention-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="mention-input" data-us="" ref={root} className={props.className}>
      {state.empty ? (
        <span data-slot="mention-input-hint" aria-hidden="true">{state.placeholder}</span>
      ) : null}
      <div data-slot="mention-input-field" role="textbox" tabIndex={0} aria-multiline="true" aria-autocomplete="list" aria-haspopup="listbox" aria-label={state.label} aria-placeholder={state.placeholder} aria-controls={state.open ? 'mention-input-options' : undefined} aria-activedescendant={state.activeId}></div>
      {state.open ? (
        <div data-slot="mention-input-list" popover="manual" id="mention-input-options" role="listbox" aria-label={state.listLabel} data-up={state.up ? '' : undefined} style={{ '--x': state.x, '--y': state.y } as CSSProperties}>
          {state.items.map((m) => (
            <div key={m.id} data-slot="mention-input-option" role="option" id={m.dom} aria-selected={m.active ? 'true' : 'false'} data-active={m.active ? '' : undefined} onPointerMove={() => controller.hover(m.i)} onClick={() => controller.pick(m.id)}>
              {m.image ? (
                <img alt="" width="28" height="28" decoding="async" src={m.image} />
              ) : null}
              {m.icon ? (
                <i aria-hidden="true">{m.icon}</i>
              ) : null}
              <span>
                <b>{m.label}</b>
                {m.hint ? (
                  <small>{m.hint}</small>
                ) : null}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
