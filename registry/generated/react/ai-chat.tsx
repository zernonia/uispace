'use client'
// Generated from registry/ai-chat/ai-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { createAiChat, type ChatMessage, type Source } from '@uispace/core/blocks/ai-chat'
import { Chat } from './chat'
import { Sources } from './sources'

export interface AiChatProps {
  heading?: string
  subheading?: string
  messages: ChatMessage[]
  replies?: string[]
  sources?: Source[]
  onSend?: (event: { text: string }) => void

  /** Added to the root element's classes. */
  className?: string
}

export function AiChat(props: AiChatProps) {
  const [controller] = useState(() => createAiChat({ heading: props.heading, subheading: props.subheading, messages: props.messages, replies: props.replies, sources: props.sources }))
  const state = useSyncExternalStore(controller.subscribe, controller.getState, controller.getState)
  const root = useRef<HTMLElementTagNameMap['section']>(null)

  // Latest handlers on every render, so callers can pass inline functions.
  useEffect(() => {
    controller.setOptions({ onSend: props.onSend })
  })
  useEffect(() => controller.setHeading(props.heading), [controller, props.heading])
  useEffect(() => controller.setSubheading(props.subheading), [controller, props.subheading])
  useEffect(() => controller.setMessages(props.messages), [controller, props.messages])
  useEffect(() => controller.setReplies(props.replies), [controller, props.replies])
  useEffect(() => controller.setSources(props.sources), [controller, props.sources])
  useEffect(() => {
    Reflect.set(root.current!, Symbol.for('uispace'), { name: 'ai-chat', controller: controller, agent: {'actions':{'send':'Send a message to the assistant: pass the text.'}} })
    controller.mount(root.current!)
    return () => controller.destroy()
  }, [controller])

  return (
    <section data-slot="ai-chat" data-block="" data-us="" ref={root} data-visible={state.visible ? '' : undefined} className={props.className}>
      {state.heading ? (
        <header data-slot="block-head"><h2>{state.heading}</h2><p>{state.subheading}</p></header>
      ) : null}
      <div data-slot="ai-chat-grid">
        <Chat messages={state.messages} typing={state.typing} onSend={($event) => controller.send($event.text)} />
        <article data-slot="block-panel" data-panel="sources">
          <header data-slot="block-panel-head">
            <h3>Sources</h3>
            <span data-slot="block-note">{state.count}</span>
          </header>
          <Sources items={state.sources} open={true} />
        </article>
      </div>
    </section>
  )
}
