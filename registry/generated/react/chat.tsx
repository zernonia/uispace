'use client'
// Generated from registry/chat/chat.spec.mjs: edit the spec, then run `pnpm generate`.
// Message bubbles grouped by sender, a typing indicator, and new messages that spring in from their side.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createChat, type ChatMessage } from '@uispace/core/chat'

export interface ChatProps {
  messages: ChatMessage[]
  typing?: boolean
  onSend?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function Chat(props: ChatProps) {
  const [controller] = useState(() => createChat({ messages: props.messages, typing: props.typing }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['div']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setMessages(props.messages), [controller, props.messages])
  useEffect(() => controller.setTyping(props.typing), [controller, props.typing])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'chat', controller: controller })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <div data-slot="chat" data-us="" ref={root} className={props.className}>
      <div data-slot="chat-list" role="log" aria-live="polite" aria-label="Messages" tabIndex={0}>
        {state.rows.map((row) => (
          <div key={row.id} data-slot="chat-message" data-from={row.from} data-first={row.first ? '' : undefined} data-last={row.last ? '' : undefined}>
            <span data-slot="chat-bubble">{row.text}</span>
            {row.last && row.time ? (
              <span data-slot="chat-time">{row.time ?? ''}</span>
            ) : null}
          </div>
        ))}
        {state.typing ? (
          <div data-slot="chat-message" data-from="them" data-first="" data-last="">
            <span data-slot="chat-typing" role="img" aria-label="Typing"><i></i><i></i><i></i></span>
          </div>
        ) : null}
      </div>
      <form data-slot="chat-form">
        <input data-slot="chat-input" placeholder="Message…" aria-label="Message" autoComplete="off" />
        <button type="submit" data-slot="chat-send" aria-label="Send">↑</button>
      </form>
    </div>
  )
}
