// Generated from registry/ai-chat/ai-chat.spec.mjs: edit the spec, then run `pnpm generate`.
// An assistant chat: send a message and it answers after a moment of typing, with its sources listed beside the conversation.
import { createEffect, createSignal, onSettled, Show } from 'solid-js'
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
  class?: string
}

export function AiChat(props: AiChatProps) {
  const controller = createAiChat({
    heading: props.heading,
    subheading: props.subheading,
    messages: props.messages,
    replies: props.replies,
    sources: props.sources,
    onSend: (event) => props.onSend?.(event),
  })
  const [state, setState] = createSignal(controller.getState())
  const unsubscribe = controller.subscribe(() => setState(controller.getState()))
  let root!: HTMLElementTagNameMap['section']

  createEffect(() => props.heading, (value) => controller.setHeading(value))
  createEffect(() => props.subheading, (value) => controller.setSubheading(value))
  createEffect(() => props.messages, (value) => controller.setMessages(value))
  createEffect(() => props.replies, (value) => controller.setReplies(value))
  createEffect(() => props.sources, (value) => controller.setSources(value))
  onSettled(() => {
    Reflect.set(root, Symbol.for('uispace'), { name: 'ai-chat', controller: controller, agent: {'actions':{'send':'Send a message to the assistant: pass the text.'}} })
    controller.mount(root)
    return () => {
      unsubscribe()
      controller.destroy()
    }
  })

  return (
    <section data-slot="ai-chat" data-block="" data-us="" ref={root} data-visible={state().visible ? '' : undefined} class={props.class}>
      <Show when={state().heading}>
        <header data-slot="block-head"><h2>{state().heading}</h2><p>{state().subheading}</p></header>
      </Show>
      <div data-slot="ai-chat-grid">
        <Chat messages={state().messages} typing={state().typing} onSend={($event) => controller.send($event.text)} />
        <article data-slot="block-panel" data-panel="sources">
          <header data-slot="block-panel-head">
            <h3>Sources</h3>
            <span data-slot="block-note">{state().count}</span>
          </header>
          <Sources items={state().sources} open={true} />
        </article>
      </div>
    </section>
  )
}
