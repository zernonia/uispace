// Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.
import { createEffect, createSignal, For, onSettled, Show } from 'solid-js'
import { createChat, type ChatMessage } from '@uispace/core/chat'

export interface ChatProps {
  messages: ChatMessage[]
  typing?: boolean
  onSend?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  class?: string
}

export function Chat(props: ChatProps) {
  const controller = createChat({
    messages: props.messages,
    typing: props.typing,
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['div']

  createEffect(() => props.messages, (value) => controller.setMessages(value))
  createEffect(() => props.typing, (value) => controller.setTyping(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'chat', controller: controller })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <div data-slot="chat" data-us="" ref={root} class={props.class}>
      <div data-slot="chat-list" role="log" aria-live="polite" aria-label="Messages" tabindex="0">
        <For each={state().rows} keyed={(row: any) => row.id}>
          {(row$: () => any) => (
            <div data-slot="chat-message" data-from={row$().from} data-first={row$().first ? '' : undefined} data-last={row$().last ? '' : undefined}>
              <span data-slot="chat-bubble">{row$().text}</span>
              <Show when={row$().last && row$().time}>
                <span data-slot="chat-time">{row$().time ?? ''}</span>
              </Show>
            </div>
          )}
        </For>
        <Show when={state().typing}>
          <div data-slot="chat-message" data-from="them" data-first="" data-last="">
            <span data-slot="chat-typing" role="img" aria-label="Typing"><i></i><i></i><i></i></span>
          </div>
        </Show>
      </div>
      <form data-slot="chat-form">
        <input data-slot="chat-input" placeholder="Message…" aria-label="Message" autocomplete="off" />
        <button type="submit" data-slot="chat-send" aria-label="Send">↑</button>
      </form>
    </div>
  )
}
