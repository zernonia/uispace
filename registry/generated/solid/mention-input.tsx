// Generated from registry/mention-input/mention-input.spec.mjs: edit the spec, then run `pnpm generate`.
// A message box that knows @people and /commands: a list opens at the caret, and what you pick becomes a chip inside the text.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createMentionInput, type MentionTrigger, type Mention } from '@uispace/core/mention-input'

export interface MentionInputProps {
  triggers: MentionTrigger[]
  value?: string
  placeholder?: string
  label?: string
  onValueChange?: (event: { value: string; mentions: Mention[] }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function MentionInput(props: MentionInputProps) {
  const controller = createMentionInput({
    triggers: props.triggers,
    value: props.value,
    placeholder: props.placeholder,
    label: props.label,
    onValueChange: (event) => props.onValueChange?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.triggers, (value) => controller.setTriggers(value))
  createEffect(() => props.value, (value) => controller.setValue(value))
  createEffect(() => props.placeholder, (value) => controller.setPlaceholder(value))
  createEffect(() => props.label, (value) => controller.setLabel(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'mention-input', controller: controller, agent: {'actions':[]} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="mention-input" data-us="" ref={root} class={props.class}>
      <Show when={state().empty}>
        <span data-slot="mention-input-hint" aria-hidden="true">{state().placeholder}</span>
      </Show>
      <div data-slot="mention-input-field" role="textbox" tabindex="0" aria-multiline="true" aria-autocomplete="list" aria-haspopup="listbox" aria-label={state().label} aria-placeholder={state().placeholder} aria-controls={state().open ? 'mention-input-options' : undefined} aria-activedescendant={state().activeId}></div>
      <Show when={state().open}>
        <div data-slot="mention-input-list" popover="manual" id="mention-input-options" role="listbox" aria-label={state().listLabel} data-up={state().up ? '' : undefined} style={{ '--x': state().x, '--y': state().y }}>
          <For each={state().items} keyed={(m: any) => m.id}>
            {(m$: () => any) => (
              <div data-slot="mention-input-option" role="option" id={m$().dom} aria-selected={m$().active ? 'true' : 'false'} data-active={m$().active ? '' : undefined} onPointerMove={() => controller.hover(m$().i)} onClick={() => controller.pick(m$().id)}>
                <Show when={m$().image}>
                  <img alt="" width="28" height="28" decoding="async" src={m$().image} />
                </Show>
                <Show when={m$().icon}>
                  <i aria-hidden="true">{m$().icon}</i>
                </Show>
                <span>
                  <b>{m$().label}</b>
                  <Show when={m$().hint}>
                    <small>{m$().hint}</small>
                  </Show>
                </span>
              </div>
            )}
          </For>
        </div>
      </Show>
    </div>
  )
}
